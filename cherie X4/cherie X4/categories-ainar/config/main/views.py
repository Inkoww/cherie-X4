from django.shortcuts import render
from django.http import JsonResponse

PRODUCTS = [
    "jackets",
    "jeans",
    "coats",
    "trousers",
    "tops",
    "shirts",
    "hoodie",
    "cardigans",
    "skirts",
    "dress",
    "accessories",
    "shoes",
    "bags",
]

def home(request):
    return render(request, 'main/index.html')

def search_autocomplete(request):
    q = request.GET.get("q", "").lower()

    if not q:
        return JsonResponse([], safe=False)

    results = [p for p in PRODUCTS if p.startswith(q)]
    return JsonResponse(results[:8], safe=False)
