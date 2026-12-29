import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient

from backend.app import app
from backend.evaluate_research import cohort


class ResearchWorkspace(unittest.TestCase):
    def setUp(self):
        temporary = self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(patch.dict(os.environ, {"DMLAB_RESEARCH_DB":str(Path(temporary)/"records.db")}))
        self.client = self.enterContext(TestClient(app))

    def test_screened_dataset_and_seed_holdout(self):
        manifest, train, test = cohort()
        self.assertEqual(len(manifest["runs"]), 72)
        self.assertEqual(len(train[0])+len(test[0]), sum(run["validation"]["training_eligible"] for run in manifest["runs"]))
        self.assertTrue(set(train[2]).isdisjoint(set(test[2])))
        report = self.client.get("/api/research/benchmark").json()
        self.assertEqual(report["maps_sha256"],manifest["maps_sha256"])
        self.assertEqual(report["results"]["Direct map RMSE"]["examples"],len(test[0]))

    def test_deterministic_c_facts_and_retrieved_sources(self):
        demo = self.client.get("/api/matcher/demo/1").json()["reference"]
        verified = self.client.post("/api/research/verify",json={"reference":demo})
        verified.raise_for_status()
        proposal = verified.json()
        self.assertIn(proposal["validation"]["status"], ("passed","failed"))
        self.assertEqual(len(proposal["residual"]), 4096)
        saved = self.client.get("/api/research/records/"+proposal["record_id"]).json()
        self.assertEqual(saved["reference_sha256"],proposal["reference_sha256"])
        with patch("backend.research.select_evidence",side_effect=OSError):
            response=self.client.post("/api/research/ask",json={
                "text":"How does lensing convergence help understand the merger?", "record_id":proposal["record_id"]}).json()
        self.assertEqual(response["method"],"local retrieval")
        self.assertTrue(any(item["id"]=="hff-convergence" for item in response["evidence"]))
        self.assertEqual(response["verified_facts"]["rmse"], proposal["rmse"])
        self.assertTrue(all(item["url"].startswith("https://") for item in response["evidence"]))

    def test_rejects_foreign_distribution_and_missing_sources(self):
        reference = self.client.get("/api/matcher/demo/1").json()["reference"]
        reference["values"]=[0]*4096
        reference["values"][0]=5e10
        self.assertEqual(self.client.post("/api/research/verify",json={"reference":reference}).status_code,422)
        answer=self.client.post("/api/research/ask",json={"text":"zzzzzzzzzzqqqq"}).json()
        self.assertEqual(answer["evidence"],[])
        self.assertIsNotNone(answer["unsupported"])
