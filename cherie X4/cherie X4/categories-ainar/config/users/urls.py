from django.urls import path
from . import views
from .views import profile, cart_view, add_to_cart, update_cart, remove_from_cart


urlpatterns = [
    path("register/", views.register, name="register"),
    path("login/", views.login_view, name="login"),
    path('profile/', profile, name='profile'),
    path('cart/', cart_view, name='cart'),
    path('add-to-cart/', add_to_cart, name='add_to_cart'),
    path('update-cart/', update_cart, name='update_cart'),
    path('remove-from-cart/', remove_from_cart, name='remove_from_cart'),   
]
