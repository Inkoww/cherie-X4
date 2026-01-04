from django.urls import path
from .views import search_autocomplete

urlpatterns = [
    path('search/', search_autocomplete, name='search_autocomplete'),
]
