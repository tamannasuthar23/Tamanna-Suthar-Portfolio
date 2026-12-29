#!/usr/bin/env bash
set -o errexit

uv python install 3.12
uv pip install --python 3.12 --system -r requirements.txt

uv run --python 3.12 --no-project python manage.py collectstatic --noinput

if [ -n "${DATABASE_URL:-${POSTGRES_URL:-}}" ]; then
  uv run --python 3.12 --no-project python manage.py migrate --noinput
  uv run --python 3.12 --no-project python manage.py seed_portfolio
fi