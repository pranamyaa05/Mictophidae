"""Integration checks for model ranking and the reference-geometry contract."""

from copy import deepcopy
import unittest

from fastapi.testclient import TestClient

from backend.app import app


class ReferenceMatcherAPI(unittest.TestCase):
    def setUp(self):
        context = TestClient(app)
        self.client = context.__enter__()
        self.addCleanup(context.__exit__, None, None, None)

    def example(self, case=1):
        response = self.client.get(f"/api/matcher/demo/{case}")
        response.raise_for_status()
        return response.json()

    def test_reference_round_trip(self):
        classes = self.client.get("/api/matcher").json()["classes"]
        for case, expected_sigma in enumerate(classes, start=1):
            demo = self.example(case)
            self.assertEqual(demo["known_sigma"], expected_sigma)
            imported = self.client.post("/api/matcher/compare", json=demo["reference"])
            imported.raise_for_status()
            portable = imported.json()
            self.assertEqual(portable["candidates"], demo["candidates"])
            self.assertEqual(portable["in_domain"], demo["in_domain"])
            self.assertNotIn("known_sigma", portable)
            self.assertEqual({row["rmse_rank"] for row in portable["candidates"]}, {1, 2, 3})
            self.assertTrue(all(row["rmse"] >= 0 for row in portable["candidates"]))
            if portable["in_domain"]:
                scores = [row["score"] for row in portable["candidates"]]
                self.assertAlmostEqual(sum(scores), 1)
                self.assertEqual(sorted(scores, reverse=True), scores)

    def test_geometry_mismatch_and_empty_map(self):
        reference = self.example()["reference"]
        for invalid in (
            {"axis": 0}, {"radius": 3000}, {"time": 2500}, {"unit": "kg/m^2"},
            {"quantity": "weak_lensing_shear"}, {"source_kind": "observation"},
            {"values": [0.0] * 4096}, {"values": [1.0]},
        ):
            with self.subTest(invalid=list(invalid)):
                response = self.client.post("/api/matcher/compare", json={**reference, **invalid})
                self.assertEqual(response.status_code, 422)

    def test_out_of_domain_falls_back_to_rmse(self):
        reference = deepcopy(self.example()["reference"])
        reference["values"] = [0.0] * 4096
        reference["values"][0] = 5e10
        response = self.client.post("/api/matcher/compare", json=reference)
        response.raise_for_status()
        result = response.json()
        self.assertFalse(result["in_domain"])
        self.assertTrue(all(row["score"] is None for row in result["candidates"]))
        self.assertEqual([row["rmse_rank"] for row in result["candidates"]], [1, 2, 3])

    def test_benchmark_and_new_run(self):
        info = self.client.get("/api/matcher").json()
        report = info["benchmark"]
        self.assertEqual(report["train_runs"], 3 * report["train_seeds"])
        self.assertEqual(report["test_runs"], 3 * report["test_seeds"])
        self.assertEqual(report["ai_correct"], sum(row["ai_correct"] for row in report["accuracy_by_class"]))
        response = self.client.post("/api/matcher/generate?sigma=2.75&seed=3101")
        response.raise_for_status()
        result = response.json()
        self.assertEqual(result["known_sigma"], 2.75)
        self.assertEqual(sorted(row["sigma"] for row in result["candidates"]), [0, 1, 5])
        self.assertEqual(result["reference"]["time"], 2000)
        self.assertIn("3101", result["reference"]["source"])
        self.assertEqual(len(result["reference"]["values"]), 4096)
        for cross_section in ("-0.1", "5.01", "NaN"):
            with self.subTest(cross_section=cross_section):
                self.assertEqual(self.client.post(f"/api/matcher/generate?sigma={cross_section}").status_code, 422)
        self.assertEqual(self.client.post("/api/matcher/generate?seed=1101").status_code, 422)
