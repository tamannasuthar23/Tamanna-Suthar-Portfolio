#!/usr/bin/env bash
set -o errexit

uv pip install --system -r requirements.txt
python3 manage.py collectstatic --noinput

if [ -n "${DATABASE_URL:-${POSTGRES_URL:-}}" ]; then
  python3 manage.py migrate --noinput
  python3 manage.py seed_portfolio
fi
