#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"
if [ -x .venv/bin/python ]; then
    python="${PYTHON:-.venv/bin/python}"
else
    python="${PYTHON:-python3}"
fi
if ! "$python" -c 'import astropy, fastapi, uvicorn, numpy, scipy.special, h5py, python_multipart' >/dev/null 2>&1; then
    printf '%s\n' 'Install the Python dependencies with: python3 -m pip install -r backend/requirements.txt' >&2
    exit 1
fi
if [ ! -f frontend/dist/index.html ]; then
    (cd frontend && npm ci && npm run build)
fi
./build.sh
# Port 0 lets the OS choose a free port. Uvicorn prints the bound URL.
exec "$python" -m uvicorn backend.app:app --host 127.0.0.1 --port "${DMLAB_PORT:-0}"
