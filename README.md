# Tamanna Suthar — Portfolio

This portfolio uses HTML, CSS, JavaScript, Django, and PostgreSQL, configured for deployment on Vercel. The existing visual theme, content, and responsive styles are retained.

## Run locally with PostgreSQL

1. Install Python 3.12 (or 3.10+) and PostgreSQL.
2. Open a terminal in this folder and install the required packages:

```powershell
pip install -r requirements.txt
```

3. Set your PostgreSQL connection string (or copy `.env.example` to `.env` and export `DATABASE_URL` or `PGDATABASE`/`PGUSER`/`PGPASSWORD`/`PGHOST`/`PGPORT`):

```powershell
$env:DATABASE_URL="postgresql://postgres:your_password@localhost:5432/portfolio"
```

4. Run migrations and load the initial portfolio content:

```powershell
python manage.py migrate
python manage.py seed_portfolio
```

5. Start the website:

```powershell
python manage.py runserver
```

6. Open http://127.0.0.1:8000/ in your browser.

## Deploy on Vercel

1. Create a managed PostgreSQL database (such as Neon, Supabase, or Vercel Postgres) and copy its connection string.
2. Push this repository to GitHub and import it into Vercel.
3. In Vercel **Project Settings → Environment Variables**, add:
   - `DATABASE_URL`: your PostgreSQL connection string
   - `SECRET_KEY`: a strong random Django secret key
   - `DEBUG`: `False`
4. Deploy. Vercel will serve static files via `@vercel/static` and WhiteNoise, and `portfolio_core/wsgi.py` will automatically run `migrate` and `seed_portfolio` on first startup if the database is empty.

## Main folders

- `portfolio/` — Django models, forms, views, and website routes.
- `portfolio_core/` — Django settings and main routes.
- `templates/` — HTML pages and sections.
- `static/css/` — Portfolio design and responsive styles.
- `static/js/` — Navigation, filters, animations, and contact form behaviour.
- `static/images/` — Portfolio images, including the profile photo.
- `static/files/` — Downloadable resume PDF.

## Portfolio content

The approved profile, services, experience, and toolkit content is stored in `db.sqlite3`. Do not run a database reset if you want to keep this content.

The project buttons currently use the GitHub profile link. The Live Project links are placeholders until the Render URLs are supplied.

## Contact form

The contact form validates visitor details and saves submitted messages in the database.
