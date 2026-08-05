from rest_framework import serializers

from .models import Bookmark
from articles.serializers import ArticleSerializer


class BookmarkSerializer(serializers.ModelSerializer):
    article = ArticleSerializer(read_only=True)

    class Meta:
        model = Bookmark
        fields = [
            "id",
            "article",
            "created_at",
        ]