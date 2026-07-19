import feedparser

from django.core.management.base import BaseCommand

from articles.models import Article
from sources.models import Source


class Command(BaseCommand):
    help = "Import articles from RSS feeds"

    def handle(self, *args, **kwargs):
        sources = Source.objects.all()

        for source in sources:
            self.stdout.write(f"Fetching {source.name}...")

            feed = feedparser.parse(source.rss_url)

            for entry in feed.entries[:10]:
                title = entry.get("title", "")

                if Article.objects.filter(title=title).exists():
                    continue

                Article.objects.create(
                    title=title,
                    source=source.name,
                    category=source.category,
                )

                self.stdout.write(f"Added: {title}")

        self.stdout.write(
            self.style.SUCCESS("News import completed!")
        )