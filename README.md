# Tamanna Suthar — Portfolio

This portfolio uses HTML, CSS, JavaScript, Django, and SQLite. The existing visual theme and responsive styles are retained.

## Run locally

1. Install Python 3.10 or newer.
2. Open this folder in VS Code.
3. Open a terminal in this folder.
4. Install the required packages:

```powershell
pip install -r requirements.txt
```

5. Start the website:

```powershell
python manage.py runserver
```

6. Open http://127.0.0.1:8000/ in your browser.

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
