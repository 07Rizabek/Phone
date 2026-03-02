from __future__ import annotations

from decimal import Decimal

from .models import Product

CART_SESSION_KEY = "techzone_cart"
BONUS_USE_SESSION_KEY = "techzone_bonus_use"


def get_cart_map(request):
    raw = request.session.get(CART_SESSION_KEY, {})
    if not isinstance(raw, dict):
        return {}
    out = {}
    for key, value in raw.items():
        try:
            product_id = int(key)
            qty = int(value)
        except (TypeError, ValueError):
            continue
        if qty > 0:
            out[product_id] = min(qty, 9)
    return out


def save_cart_map(request, cart_map):
    request.session[CART_SESSION_KEY] = {str(k): int(v) for k, v in cart_map.items() if int(v) > 0}
    request.session.modified = True


def set_bonus_use(request, amount):
    request.session[BONUS_USE_SESSION_KEY] = max(0, int(amount or 0))
    request.session.modified = True


def get_bonus_use(request):
    try:
        return max(0, int(request.session.get(BONUS_USE_SESSION_KEY, 0)))
    except (TypeError, ValueError):
        return 0


def clear_bonus_use(request):
    request.session[BONUS_USE_SESSION_KEY] = 0
    request.session.modified = True


def get_cart_items(request):
    cart_map = get_cart_map(request)
    if not cart_map:
        return []
    products = Product.objects.filter(id__in=cart_map.keys()).prefetch_related("images")
    product_map = {product.id: product for product in products}
    items = []
    for product_id, qty in cart_map.items():
        product = product_map.get(product_id)
        if not product:
            continue
        line_total = Decimal(qty) * product.price
        items.append({"product": product, "qty": qty, "line_total": line_total})
    return items


def cart_subtotal(items):
    total = Decimal("0")
    for item in items:
        total += item["line_total"]
    return total


def cart_count(request):
    return sum(get_cart_map(request).values())


def max_bonus_allowed(profile_points, subtotal):
    return min(int(profile_points), int(subtotal * Decimal("0.25")))
