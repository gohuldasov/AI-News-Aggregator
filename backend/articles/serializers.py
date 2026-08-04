from rest_framework import serializers

from .models import Article, Category
from sources.models import Source


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = [
            "id",
            "name",
        ]


class SourceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Source
        fields = [
            "id",
            "name",
            "rss_url",
            "category",
        ]


class ArticleSerializer(serializers.ModelSerializer):
    source = SourceSerializer(read_only=True)
    category = CategorySerializer(read_only=True)

    class Meta:
        model = Article
        fields = [
            "id",
            "title",
            "slug",
            "description",
            "content",
            "image_url",
            "article_url",
            "author",
            "source",
            "category",
            "published_at",
            "ai_summary",
            "is_ai_summarized",
            "language",
            "created_at",
            "updated_at",
        ]