from django.urls import path
from .views import category_page

urlpatterns = [
    # Старая ссылка для совместимости
    path('category/<slug:slug>/', category_page, name='category'),

    # Новый универсальный путь по корню для всех категорий
    # slug берётся из template_map внутри view
    path('<slug:slug>/', category_page, name='category_short'),
]
