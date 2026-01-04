from django.shortcuts import render, get_object_or_404
from .models import Category, Color, Size


def category_page(request, slug):
    category = get_object_or_404(Category, slug=slug)
    products = category.products.all()

    template_map = {
        'coats': 'shop/categories/coats.html',
        'skirts': 'shop/categories/skirts.html',
        'trousers': 'shop/categories/trousers.html',
        'accessories': 'shop/categories/accessories.html',
        'bags': 'shop/categories/bags.html',
        'cardigans': 'shop/categories/cardigans.html',
        'jackets': 'shop/categories/jackets.html',
        'hoodies': 'shop/categories/hoodies.html',
        'shirts': 'shop/categories/shirts.html',
        'shoes': 'shop/categories/shoes.html',
        'tops': 'shop/categories/tops.html',
        'dresses': 'shop/categories/dresses.html',
    }

    template = template_map.get(slug, 'shop/categories/category_default.html')

    products_top = products[:6]
    products_middle = []
    products_bottom = products[6:]

    if slug == "accessories":
        products_top = products[:3]
        products_middle = []
        products_bottom = products[3:]

    if slug == "coats":
        products_top = products[:6]
        products_middle = products[6:9]
        products_bottom = products[9:]

    if slug == "dresses":
        products_top = products[:3]
        products_middle = []
        products_bottom = products[3:]

    if slug == "hoodies":
        products_top = products[:3]
        products_middle = []
        products_bottom = products[3:]

    if slug == "shirts":
        products_top = products[:3]
        products_middle = []
        products_bottom = products[3:]

    if slug == "tops":
        products_top = products[:9]
        products_middle = []
        products_bottom = products[9:]

    context = {
        "category": category,
        "products_top": products_top,
        "products_middle": products_middle,
        "products_bottom": products_bottom,
        "colors": Color.objects.all(),
        "sizes": Size.objects.all(),
    }


    return render(request, template, context)
