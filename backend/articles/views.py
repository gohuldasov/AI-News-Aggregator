from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, generics

from .models import Article,Category
from .serializers import (
    ArticleSerializer,
    CategorySerializer,
)
class CategoryListView(generics.ListAPIView):
    queryset = Category.objects.all().order_by("name")
    serializer_class = CategorySerializer


class ArticleListView(generics.ListAPIView):
    queryset = (
        Article.objects
        .select_related("source", "category")
        .all()
        .order_by("-published_at")
    )

    serializer_class = ArticleSerializer

    filter_backends = [
        DjangoFilterBackend,
        filters.SearchFilter,
        filters.OrderingFilter,
    ]

    filterset_fields = [
        "language",
        "source",
        "category",
    ]

    search_fields = [
        "title",
        "description",
        "content",
    ]

    ordering_fields = [
        "published_at",
        "created_at",
    ]

class ArticleDetailView(generics.RetrieveAPIView):
    queryset = (
        Article.objects
        .select_related("source", "category")
        .all()
    )

    serializer_class = ArticleSerializer
    lookup_field = "slug"