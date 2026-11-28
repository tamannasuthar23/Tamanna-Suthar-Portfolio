from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "The portfolio database already contains Tamanna's approved content."

    def handle(self, *args, **options):
        self.stdout.write(
            self.style.SUCCESS(
                "No seeding was needed. Existing portfolio content was kept unchanged."
            )
        )
