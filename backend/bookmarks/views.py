from django.shortcuts import render

# Create your views here.
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Bookmark
from .serializers import BookmarkSerializer
from articles.models import Article


class BookmarkListView(generics.ListAPIView):
    serializer_class = BookmarkSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Bookmark.objects
            .filter(user=self.request.user)
            .select_related("article")
            .order_by("-created_at")
        )


class ToggleBookmarkView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, article_id):
        article = Article.objects.get(id=article_id)

        bookmark = Bookmark.objects.filter(
            user=request.user,
            article=article,
        )

        if bookmark.exists():
            bookmark.delete()

            return Response(
                {
                    "bookmarked": False,
                    "message": "Bookmark removed",
                }
            )

        Bookmark.objects.create(
            user=request.user,
            article=article,
        )

        return Response(
            {
                "bookmarked": True,
                "message": "Bookmarked",
            },
            status=status.HTTP_201_CREATED,
        )