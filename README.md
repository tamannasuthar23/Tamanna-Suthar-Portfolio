# Tamanna Suthar — Portfolio

This portfolio is built with Django, HTML, CSS, JavaScript, and PostgreSQL (for production), configured for Vercel's native zero-configuration Django deployment.

## Run locally

1. Install Python 3.12 (or 3.10+).
2. Open a terminal in this folder and install the required packages:

```powershell
pip install -r requirements.txt
```

3. *(Optional)* To use PostgreSQL locally instead of SQLite, set `DATABASE_URL`:

```powershell
$env:DATABASE_URL="postgresql://postgres:your_password@localhost:5432/portfolio"
```

4. Run migrations and seed the initial portfolio content if the database is empty:

```powershell
python manage.py migrate
python manage.py seed_if_empty
```

5. Start the development server:

```powershell
python manage.py runserver
```

6. Open http://127.0.0.1:8000/ in your browser.

## Deploy on Vercel (Zero-Configuration Django)

Vercel natively detects `manage.py`, resolves `WSGI_APPLICATION` from `portfolio_core/settings.py`, and collects static files automatically (`STATIC_ROOT = BASE_DIR / 'staticfiles'`) with WhiteNoise.

1. Create a managed PostgreSQL database (such as Neon, Supabase, or Vercel Postgres) and copy its connection string.
2. Run migrations and load the initial portfolio data into your production PostgreSQL database from your local machine:

```powershell
$env:DATABASE_URL="your_production_postgresql_url"
python manage.py migrate
python manage.py seed_if_empty
```

3. Push this repository to GitHub and import it into Vercel.
4. In Vercel **Project Settings → Environment Variables**, add:
   - `DATABASE_URL`: your PostgreSQL connection string (required in production)
   - `SECRET_KEY`: a strong random Django secret key (required in production)
   - `DEBUG`: `False`
5. Deploy. Vercel will install `requirements.txt`, run `collectstatic`, and serve the Django application on Python 3.12.

## Main folders

- `portfolio/` — Django models, forms, views, fixtures, management commands, and routes.
- `portfolio_core/` — Django settings and main URL/WSGI configuration.
- `templates/` — HTML pages and sections.
- `static/css/` — Portfolio design and responsive styles.
- `static/js/` — Navigation, filters, certificate modal, animations, and contact form behaviour.
- `static/images/` — Portfolio images, including profile and certificate images.
- `static/files/` — Downloadable resume PDF.

## Contact form

The contact form validates visitor details and saves submitted messages in the database.
