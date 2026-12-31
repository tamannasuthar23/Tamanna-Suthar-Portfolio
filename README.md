# Tamanna Suthar — Portfolio

This portfolio is built with Django, HTML, CSS, JavaScript, and PostgreSQL (for production), configured for deployment on **Render**.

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

## Deploy on Render

1. Create a PostgreSQL database on Render and copy its **Internal Database URL** (or External Database URL).
2. Push this repository to GitHub.
3. On Render, create a **Blueprint** (using `render.yaml`) or a **Web Service** with:
   - **Runtime**: Python 3 (`3.12.10`)
   - **Build Command**: `bash build.sh`
   - **Start Command**: `gunicorn portfolio_core.wsgi:application`
4. In Render **Environment Variables**, set:
   - `DATABASE_URL`: your Render PostgreSQL connection string (required in production)
   - `SECRET_KEY`: a strong random Django secret key (auto-generated when using `render.yaml`)
   - `DEBUG`: `False` (automatically defaults to `False` on Render)
5. Deploy. `build.sh` installs dependencies, collects static files into `staticfiles/` for WhiteNoise, runs `migrate`, and runs `seed_if_empty` to populate initial portfolio content.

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
