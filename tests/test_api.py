"""Run from the repository root with python3 -m unittest discover -s tests."""
import json
from io import BytesIO
import struct
import unittest

import h5py
from fastapi.testclient import TestClient

from backend.app import app


def decode_frame(response):
    response.raise_for_status()
    length, = struct.unpack_from("<I", response.content)
    header = json.loads(response.content[4:4 + length])
    values = struct.unpack_from("<" + "f" * (4 * header["count"]), response.content, 4 + length)
    return header, values


class EngineAPI(unittest.TestCase):
    def setUp(self):
        self.context = TestClient(app)
        self.client = self.context.__enter__()
        self.addCleanup(self.context.__exit__, None, None, None)

    def make_run(self, **config):
        response = self.client.post("/api/runs", json={"count": 256, **config})
        self.assertEqual(response.status_code, 201, response.text)
        return response.json()["id"]

    def test_lifecycle_and_snapshot(self):
        run = self.make_run()
        path = "/api/runs/" + run
        header, initial = decode_frame(self.client.post(path + "/frame?show_boxes=true"))
        self.assertGreater(header["boxes"], 0)
        self.assertEqual(header["stats"]["step"], 0)
        self.assertAlmostEqual(header["stats"]["separation"], 4000.0, places=6)
        moved_header, moved = decode_frame(self.client.post(path + "/frame?steps=4"))
        self.assertEqual(moved_header["stats"]["time"], 16)
        self.assertNotEqual(initial, moved)
        self.assertEqual(moved_header["stats"]["scatter"], 0)
        self.assertEqual(set(moved[3::4]), {0, 1})
        density = self.client.get(path + "/density?axis=2&bins=32&radius=100000").json()
        self.assertEqual(density["step"], 4)
        self.assertEqual(density["time"], 16)
        self.assertEqual(density["axis"], 2)
        self.assertEqual(density["settings"]["seed"], 42)
        self.assertAlmostEqual(sum(density["values"]) * (200000 / 32)**2 / 1e15, 2.0)
        groups = self.client.get(path + "/groups").json()
        self.assertIn("center", groups[0])

        exported = self.client.get(path + "/snapshot.h5")
        self.assertEqual(exported.status_code, 200)
        with h5py.File(BytesIO(exported.content)) as file:
            self.assertEqual(file.attrs["time_myr"], 16)
            self.assertEqual(file["particles/position_kpc"].shape, (256, 3))
            self.assertAlmostEqual(file["particles/mass_msun"][:].sum() / 1e15, 2.0)
            self.assertAlmostEqual(file["particles/position_kpc"][0, 0], moved[0], delta=.0005)

        self.assertEqual(self.client.delete(path).status_code, 204)
        self.assertEqual(self.client.post(path + "/frame").status_code, 404)

    def test_seed_reproducibility_and_validation(self):
        first, second = (self.make_run(sigma=1, seed=7) for _ in range(2))
        a = decode_frame(self.client.post(f"/api/runs/{first}/frame?steps=12"))
        b = decode_frame(self.client.post(f"/api/runs/{second}/frame?steps=12"))
        self.assertEqual(a[1], b[1])
        self.assertEqual(a[0]["stats"]["scatter"], b[0]["stats"]["scatter"])
        self.assertGreater(a[0]["stats"]["pairs"], 0)
        self.assertEqual(self.client.post("/api/runs", json={"dt": 0}).status_code, 422)
        self.assertEqual(self.client.get("/api/profile?profile=4").status_code, 200)
        self.assertIn("All C checks passed.", self.client.get("/api/validation").json()["report"])

    def test_adaptive_scheduler(self):
        run = self.make_run(adaptive=True, dt=12, min_dt=.25, preset="isolated")
        header, _ = decode_frame(self.client.post(f"/api/runs/{run}/frame?steps=4"))
        stats = header["stats"]
        self.assertEqual(stats["step"], 4)
        self.assertEqual(stats["heap_builds"], 4)
        self.assertEqual(stats["heap_peeks"], 4)
        self.assertTrue(.25 <= stats["last_dt"] <= 12)
        self.assertEqual(self.client.post("/api/runs", json={"adaptive": True, "sigma": 1}).status_code, 422)

    def test_frontend_distribution(self):
        html = self.client.get("/")
        self.assertEqual(html.status_code, 200)
        self.assertIn("<title>myctophidae</title>", html.text)
        asset = html.text.split('src="', 1)[1].split('"', 1)[0]
        self.assertEqual(self.client.get(asset).status_code, 200)
