from django.core.management import call_command
from django.core.management.base import BaseCommand

from portfolio.models import Profile


class Command(BaseCommand):
    help = "Seed initial portfolio content from fixtures if the database is empty."

    def handle(self, *args, **options):
        if Profile.objects.exists():
            self.stdout.write(
                self.style.SUCCESS(
                    "Portfolio content already exists. Skipping seed."
                )
            )
            return

        call_command("loaddata", "initial_data.json", verbosity=1)
        self.stdout.write(
            self.style.SUCCESS(
                "Successfully loaded initial portfolio content into the database."
            )
        )
