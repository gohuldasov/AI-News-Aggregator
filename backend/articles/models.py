from django.db import models
from sources.models import Source

class Article(models.Model):
    title = models.CharField(max_length=300)
    description = models.TextField(blank=True)
    content = models.TextField(blank=True)

    image_url = models.URLField(blank=True)
    article_url = models.URLField(unique=True)

    author = models.CharField(max_length=100, blank=True)
    source = models.ForeignKey(Source,on_delete=models.CASCADE,related_name="articles")
    category = models.CharField(max_length=100)

    published_at = models.DateTimeField(null=True, blank=True)

    ai_summary = models.TextField(blank=True)
    is_ai_summarized = models.BooleanField(default=False)

    language = models.CharField(max_length=20, default="en")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title