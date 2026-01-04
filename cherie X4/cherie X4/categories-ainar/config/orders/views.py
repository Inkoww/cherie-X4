from django.shortcuts import render
from shop.models import Product

def payment(request):
    products = Product.objects.all()[:4]
    total_price = sum(p.price for p in products)

    return render(request, "orders/payment.html", {
        "products": products,
        "total_price": total_price
    })
