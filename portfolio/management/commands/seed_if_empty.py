from django.core.management import call_command
from django.core.management.base import BaseCommand

from portfolio.models import Profile


class Command(BaseCommand):
    help = "Load initial portfolio data if the database has no Profile yet."

    def handle(self, *args, **options):
        if Profile.objects.exists():
            self.stdout.write("Portfolio data already exists; skipping seed.")
            return

        call_command("loaddata", "initial_data.json")
        self.stdout.write(self.style.SUCCESS("Loaded initial_data.json successfully."))
