from datetime import datetime

import feedparser
from django.utils import timezone

from articles.models import Article, Category
from sources.models import Source


class RSSService:
    def import_feed(self, source: Source) -> int:
        """
        Import all new articles from a single RSS feed.
        Returns the number of newly imported articles.
        """

        feed = feedparser.parse(source.rss_url)

        category, _ = Category.objects.get_or_create(
            name=source.category
        )

        imported = 0

        for entry in feed.entries:
            article_url = entry.get("link")

            # Skip if there is no URL
            if not article_url:
                continue

            # Skip duplicate articles
            if Article.objects.filter(article_url=article_url).exists():
                continue

            published_at = self.parse_published_date(entry)

            Article.objects.create(
                title=entry.get("title", ""),
                description=entry.get("summary", ""),
                content=entry.get("description", ""),
                image_url=self.get_image(entry),
                article_url=article_url,
                author=entry.get("author", ""),
                source=source,
                category=category,
                published_at=published_at,
            )

            imported += 1

        return imported

    def parse_published_date(self, entry):
        """
        Convert RSS published_parsed into a Django timezone-aware datetime.
        """

        published = entry.get("published_parsed")

        if not published:
            return None

        dt = datetime(*published[:6])

        return timezone.make_aware(dt)

    def get_image(self, entry):
        """
        Try to extract an image from the RSS entry.
        """

        if "media_content" in entry:
            media = entry.media_content

            if media:
                return media[0].get("url", "")

        if "media_thumbnail" in entry:
            media = entry.media_thumbnail

            if media:
                return media[0].get("url", "")

        return ""