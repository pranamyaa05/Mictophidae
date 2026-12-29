from hashlib import sha256
from io import BytesIO
import unittest
import tempfile
from pathlib import Path
from unittest.mock import patch
import os

from astropy.io import fits
from astropy.wcs import WCS
from fastapi.testclient import TestClient
import numpy as np

from backend.app import app
from backend.public_data import bilinear, smooth
from backend.simulation_export import export_tracks


class PublicLensingAPI(unittest.TestCase):
    def setUp(self):
        context = TestClient(app)
        self.client = context.__enter__()
        self.addCleanup(context.__exit__, None, None, None)

    def map_file(self, name="fixture_kappa.fits"):
        grid = np.full((128, 128), .5, dtype=np.float32)
        wcs = WCS(naxis=2)
        wcs.wcs.crpix = [64.5, 64.5]
        wcs.wcs.crval = [3.5, -30.4]
        wcs.wcs.cdelt = [-.005, .005]
        wcs.wcs.ctype = ["RA---TAN", "DEC--TAN"]
        payload = BytesIO()
        fits.PrimaryHDU(grid, header=wcs.to_header()).writeto(payload)
        return {"primary": (name, payload.getvalue(), "application/fits")}

    def test_matched_convergence_and_baseline(self):
        reply = self.client.post("/api/public-data/compare-convergence", files=self.map_file(),
                                 data={"time": 0, "sigma": .75, "radius": 250})
        reply.raise_for_status()
        data = reply.json()
        self.assertEqual(data["coverage"], 1)
        self.assertEqual(data["bins"], 40)
        self.assertAlmostEqual(data["ra"], 3.5)
        self.assertTrue(all(abs(value - .5) < 1e-9 for value in data["observed"]))
        self.assertAlmostEqual(data["critical_density"], 1.7774444919e9, delta=1e3)
        cdm, sidm = data["candidates"]
        self.assertEqual(cdm["map"], sidm["map"])
        self.assertEqual(cdm["rmse"], sidm["rmse"])
        self.assertEqual(cdm["scatter"], 0)
        self.assertEqual(sidm["sigma"], .75)

    def test_timeline_and_uncertainty(self):
        folder = self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(patch.dict(os.environ, {"DMLAB_RESEARCH_DB":str(Path(folder)/"timeline.db")}))
        files = self.map_file()
        files["uncertainty"] = ("error.fits", files["primary"][1], "application/fits")
        result = self.client.post("/api/public-data/compare-convergence", files=files,
            data={"time": 220, "history_start": 0, "history_interval": 100, "inclination": 20,
                  "radius": 250, "extra_sigma": "0.5,2.5"})
        result.raise_for_status()
        payload = result.json()
        self.assertEqual(payload["ranking_metric"], "standardized_rmse")
        self.assertEqual([track["sigma"] for track in payload["tracks"]], [0,1,.5,2.5])
        self.assertGreaterEqual(payload["ranking_stability"]["blocks"], 4)
        self.assertEqual(payload["ranking_stability"]["resamples"], 500)
        record=self.client.get("/api/research/records/"+payload["record_id"]).json()
        self.assertEqual(record["provenance"]["fits_sha256"],payload["provenance"]["fits_sha256"])
        for track in payload["tracks"]:
            self.assertEqual([row["time"] for row in track["snapshots"]], [0, 100, 200, 220])
            self.assertEqual(sum(row["interval_scatter"] for row in track["snapshots"]), track["snapshots"][-1]["scatter"])
            for row in track["snapshots"]:
                self.assertAlmostEqual(row["standardized_rmse"], 2 * row["rmse"])
                self.assertGreaterEqual(row["central_density"], 0)
        ranks = [row["score"] for row in payload["ranked"]]
        self.assertEqual(ranks, sorted(ranks))

    def test_browser_empty_optional_files_are_ignored(self):
        folder = self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(patch.dict(os.environ, {"DMLAB_RESEARCH_DB":str(Path(folder)/"uploads.db")}))
        original = self.map_file()["primary"][1]
        parts = [
            b'Content-Disposition: form-data; name="primary"; filename="fixture_kappa.fits"\r\n'
            b'Content-Type: application/fits\r\n\r\n' + original,
            b'Content-Disposition: form-data; name="uncertainty"; filename=""\r\n'
            b'Content-Type: application/octet-stream\r\n\r\n',
            b'Content-Disposition: form-data; name="footprint"; filename=""\r\n'
            b'Content-Type: application/octet-stream\r\n\r\n',
            b'Content-Disposition: form-data; name="history_start"\r\n\r\n0',
            b'Content-Disposition: form-data; name="time"\r\n\r\n0',
        ]
        reply = self.client.post(
            "/api/public-data/compare-convergence",
            headers={"Content-Type":"multipart/form-data; boundary=fixture"},
            content=b"--fixture\r\n" + b"\r\n--fixture\r\n".join(parts) + b"\r\n--fixture--\r\n",
        )
        reply.raise_for_status()
        data = reply.json()
        self.assertIsNone(data["uncertainty_file"])
        self.assertIsNone(data["mask_file"])
        self.assertEqual(len(data["ranked"]), 2)

    def test_uploaded_c_export_is_compared_without_running_the_engine(self):
        folder = self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(patch.dict(os.environ, {"DMLAB_RESEARCH_DB": str(Path(folder)/"export.db")}))
        bundle = export_tracks([.75], [0, 20], 250, 20, 1, 0, 1, 1000)
        payload = bundle.model_dump_json().encode()
        files = self.map_file()
        files["simulation"] = ("simulation.json", payload, "application/json")
        with patch("backend.public_data.run_track", side_effect=AssertionError("Unexpected C run")):
            reply = self.client.post("/api/public-data/compare-convergence", files=files,
                                     data={"time": 0, "radius": 550})
            files["simulation"] = ("dark-matter-reference.json", b'{"schema_version":1}', "application/json")
            invalid = self.client.post("/api/public-data/compare-convergence", files=files)
        reply.raise_for_status()
        result = reply.json()
        self.assertEqual(result["simulation_file"], "simulation.json")
        self.assertEqual(result["radius"], 250)
        self.assertEqual(result["inclination"], 20)
        self.assertEqual(result["time"], 20)
        self.assertEqual([track["sigma"] for track in result["tracks"]], [.75])
        self.assertEqual(len(result["ranked"]), 2)
        self.assertEqual(result["provenance"]["simulation_sha256"], sha256(payload).hexdigest())
        self.assertEqual(result["provenance"]["engine_sha256"], bundle.engine_sha256)
        self.assertEqual(invalid.status_code, 422)
        self.assertIn("dark-matter-reference.json", invalid.json()["detail"])
        self.assertIn("Download simulation JSON", invalid.json()["detail"])

    def test_live_run_download_round_trips_into_comparison(self):
        folder = self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(patch.dict(os.environ, {"DMLAB_RESEARCH_DB": str(Path(folder)/"live.db")}))
        created = self.client.post("/api/runs", json={"count": 256, "sigma": .75, "seed": 17})
        created.raise_for_status()
        path = "/api/runs/" + created.json()["id"]
        self.assertEqual(self.client.get(path + "/simulation.json").status_code, 422)
        for _ in range(3):
            self.client.post(path + "/frame?steps=12").raise_for_status()
        self.client.post(path + "/frame?steps=1").raise_for_status()
        density = self.client.get(path + "/density?radius=550&bins=40").json()
        with patch("backend.trajectory.advance", side_effect=AssertionError("Unexpected new trajectory")):
            exported = self.client.get(path + "/simulation.json")
            exported.raise_for_status()
            self.assertIn("simulation-sidm.json", exported.headers["content-disposition"])
            repeat = self.client.get(path + "/simulation.json")
            self.assertEqual(repeat.content, exported.content)
            files = self.map_file()
            files["simulation"] = ("simulation-sidm.json", exported.content, "application/json")
            result = self.client.post("/api/public-data/compare-convergence", files=files)
        track, = exported.json()["tracks"]
        self.assertEqual(track["initial_conditions"]["seed"], 17)
        self.assertEqual([frame["time"] for frame in track["snapshots"]], [0, 144, 148])
        self.assertEqual(track["snapshots"][-1]["surface"], density["values"])
        result.raise_for_status()
        self.assertEqual(result.json()["time"], 148)
        self.assertEqual(result.json()["simulation_file"], "simulation-sidm.json")

    def test_wrong_product_or_geometry_is_rejected(self):
        path = "/api/public-data/compare-convergence"
        wrong_type = self.client.post(path, files=self.map_file("gamma.fits"))
        self.assertEqual(wrong_type.status_code, 422)
        wrong_redshift = self.client.post(path, files=self.map_file(), data={"source_z": .2})
        self.assertEqual(wrong_redshift.status_code, 422)
        invisible = self.client.post(path, files=self.map_file(), data={"ra": 4.8, "dec": -30.4})
        self.assertEqual(invisible.status_code, 422)

    def test_interpolation_and_masked_smoothing(self):
        source = np.array([[0., 1.], [2., 3.]])
        result = bilinear(source, np.array([.5, np.nan]), np.array([.5, 0.]))
        self.assertAlmostEqual(result[0], 1.5)
        self.assertTrue(np.isnan(result[1]))
        valid = np.array([[True, True], [True, False]])
        blurred = smooth(np.ones((2, 2)), valid, 1)
        self.assertTrue(np.allclose(blurred[valid], 1))
        self.assertTrue(np.isnan(blurred[1, 1]))
