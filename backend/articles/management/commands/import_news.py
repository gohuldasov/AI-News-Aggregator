from django.core.management.base import BaseCommand

from articles.services.rss_service import RSSService
from sources.models import Source


class Command(BaseCommand):
    help = "Import articles from RSS feeds"

    def handle(self, *args, **kwargs):
        service = RSSService()

        for source in Source.objects.all():
            imported = service.import_feed(source)

            self.stdout.write(
                self.style.SUCCESS(
                    f"{source.name}: {imported} new articles"
                )
            )