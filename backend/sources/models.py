from django.db import models


class Source(models.Model):
    name = models.CharField(max_length=100)
    rss_url = models.URLField()
    category = models.CharField(max_length=100)

    def __str__(self):
        return self.name