from django.urls import path

from .views import (
    BookmarkListView,
    ToggleBookmarkView,
)

urlpatterns = [
    path(
        "",
        BookmarkListView.as_view(),
        name="bookmark-list",
    ),

    path(
        "toggle/<int:article_id>/",
        ToggleBookmarkView.as_view(),
        name="bookmark-toggle",
    ),
]