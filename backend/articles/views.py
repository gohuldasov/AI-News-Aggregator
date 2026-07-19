from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Article


@api_view(["GET"])
def news_list(request):
    articles = Article.objects.all()

    data = []

    for article in articles:
        data.append({
            "id": article.id,
            "title": article.title,
            "source": article.source,
            "category": article.category,
            "created_at": article.created_at,
        })

    return Response(data)