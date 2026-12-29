"""
WSGI config for portfolio_core project.

It exposes the WSGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/6.1/howto/deployment/wsgi/
"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'portfolio_core.settings')

application = get_wsgi_application()


def _ensure_database_ready():
    if not os.environ.get('VERCEL'):
        return
    if not (os.environ.get('DATABASE_URL') or os.environ.get('POSTGRES_URL')):
        return
    try:
        from django.core.management import call_command
        from django.db import connection

        with connection.cursor() as cursor:
            tables = connection.introspection.table_names(cursor)
        if 'portfolio_profile' not in tables:
            call_command('migrate', '--noinput')
            call_command('seed_portfolio')
    except Exception:
        pass


_ensure_database_ready()
app = application
