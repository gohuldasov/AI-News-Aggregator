from django.db import models
from django.utils.text import slugify

from sources.models import Source


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)

    class Meta:
        ordering = ["name"]
        verbose_name_plural = "Categories"

    def __str__(self):
        return self.name


class Article(models.Model):
    title = models.CharField(max_length=300)
    slug = models.SlugField(max_length=350, unique=True, blank=True)

    description = models.TextField(blank=True)
    content = models.TextField(blank=True)

    image_url = models.URLField(blank=True)
    article_url = models.URLField(unique=True)

    author = models.CharField(max_length=255, blank=True)

    source = models.ForeignKey(
        Source,
        on_delete=models.CASCADE,
        related_name="articles",
    )

    category = models.ForeignKey(
        Category,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="articles",
    )

    published_at = models.DateTimeField(null=True, blank=True)

    ai_summary = models.TextField(blank=True)
    is_ai_summarized = models.BooleanField(default=False)

    language = models.CharField(max_length=20, default="en")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-published_at"]
        indexes = [
            models.Index(fields=["published_at"]),
            models.Index(fields=["source"]),
            models.Index(fields=["category"]),
            models.Index(fields=["language"]),
        ]

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.title)
            slug = base_slug
            counter = 1

            while Article.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1

            self.slug = slug

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title} ({self.source.name})"