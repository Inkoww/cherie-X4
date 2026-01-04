from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login, get_user_model
from .forms import SignUpForm, LoginForm
from django.http import JsonResponse
from shop.models import Product
import json
from django.views.decorators.http import require_POST

User = get_user_model()

def register(request):
    if request.method == 'POST':
        form = SignUpForm(request.POST)
        if form.is_valid():
            # Создаём пользователя вручную через create_user
            user = User.objects.create_user(
                email=form.cleaned_data['email'],
                first_name=form.cleaned_data['first_name'],
                password=form.cleaned_data['password1']
            )
            # Логиним с явным указанием backend
            login(request, user, backend='django.contrib.auth.backends.ModelBackend')
            return redirect('home')
    else:
        form = SignUpForm()
    return render(request, 'users/register.html', {'form': form})

def login_view(request):
    if request.method == 'POST':
        form = LoginForm(request, data=request.POST)
        if form.is_valid():
            user = form.get_user()
            login(request, user, backend='django.contrib.auth.backends.ModelBackend')
            return redirect('home')
    else:
        form = LoginForm()
    return render(request, 'users/login.html', {'form': form})

def profile(request):
    user_data = {
        "name": "Jenny Wilson",
        "email": "jennywilson@email.com",
        "location": "Kazakhstan, Astana",
        "phone": "+7 701 456 7890",
        "orders": [
            {"name": "White Cherry Blossom Bag", "price": 214000, "size": "S", "qty": 1, "status": "Delivered", "date": "23rd April 2025", "image": "order 1.png"},
            {"name": "Plaid Flare Sleeve Dress", "price": 150000, "size": "L", "qty": 1, "status": "Delivered", "date": "8th May 2025", "image": "order 2.png"},
        ]
    }
    return render(request, 'users/profile.html', {"user": user_data})

def cart_view(request):
    cart = request.session.get('cart', {})

    cart_items = []
    cart_total = 0

    for product_id, item in cart.items():

        if not product_id or product_id == 'None':
            continue

        product = get_object_or_404(Product, id=int(product_id))

        if isinstance(item, int):
            quantity = item
            size = ''
        else:
            quantity = item.get('quantity', 1)
            size = item.get('size', '')

        total_price = product.price * quantity
        cart_total += total_price

        cart_items.append({
            'product': product,
            'quantity': quantity,
            'size': size,
            'total_price': total_price
        })

    return render(request, 'users/cart.html', {
        'cart_items': cart_items,
        'cart_total': cart_total
    })

@require_POST
def add_to_cart(request):
    data = json.loads(request.body)

    product_id = str(data.get('product_id'))
    size = data.get('size')

    cart = request.session.get('cart', {})

    if product_id in cart:
        cart[product_id]['quantity'] += 1
    else:
        cart[product_id] = {
            'quantity': 1,
            'size': size
        }

    request.session['cart'] = cart
    request.session.modified = True

    return JsonResponse({
        'success': True,
        'quantity': cart[product_id]['quantity']
    })


def update_cart(request):
    data = json.loads(request.body)
    product_id = str(data['product_id'])
    action = data['action']

    cart = request.session.get('cart', {})

    if product_id in cart:
        if action == 'plus':
            cart[product_id]['quantity'] += 1
        elif action == 'minus':
            cart[product_id]['quantity'] -= 1
            if cart[product_id]['quantity'] <= 0:
                del cart[product_id]
        elif action == 'remove':
            del cart[product_id]

    request.session['cart'] = cart
    request.session.modified = True

    return JsonResponse({'status': 'ok'})

@require_POST
def remove_from_cart(request):
    data = json.loads(request.body)
    product_id = str(data.get('product_id'))

    cart = request.session.get('cart', {})

    if product_id in cart:
        del cart[product_id]

    request.session['cart'] = cart
    request.session.modified = True

    return JsonResponse({'success': True})