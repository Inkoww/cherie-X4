from django.shortcuts import render, get_object_or_404
from shop.models import Product  

def product_detail(request, pk):
    product = get_object_or_404(Product, pk=pk)

    recommendations = Product.objects.filter(
        category=product.category
    ).exclude(id=product.id)[:6]

    return render(request, 'products/product.html', {
        'product': product,
        'recommendations': recommendations
    })