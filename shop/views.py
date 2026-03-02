from datetime import date
from decimal import Decimal

from django.contrib import messages
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.db import transaction
from django.shortcuts import get_object_or_404, redirect, render
from django.utils.http import url_has_allowed_host_and_scheme
from django.utils import timezone
from django.utils.crypto import get_random_string
from django.views.decorators.http import require_POST

from .cart import (
    clear_bonus_use,
    cart_subtotal,
    get_bonus_use,
    get_cart_items,
    get_cart_map,
    max_bonus_allowed,
    save_cart_map,
    set_bonus_use,
)
from .forms import OrderForm, ProfileForm, RegisterForm
from .models import BonusTransaction, Favorite, Order, OrderItem, Product, ProductReview

TASK_LABELS = {
    "games": "Для игр",
    "photo": "Для фото",
    "study": "Для учебы",
    "work": "Для работы",
}


def _favorite_ids(request):
    if not request.user.is_authenticated:
        return set()
    return set(Favorite.objects.filter(user=request.user).values_list("product_id", flat=True))


def _redirect_back(request, fallback_name="home"):
    next_url = request.POST.get("next") or request.GET.get("next")
    if next_url and url_has_allowed_host_and_scheme(next_url, allowed_hosts={request.get_host()}):
        return redirect(next_url)
    return redirect(fallback_name)


def _generate_order_number():
    prefix = timezone.now().strftime("TZ-%y%m%d")
    while True:
        candidate = f"{prefix}{get_random_string(4, allowed_chars='0123456789')}"
        if not Order.objects.filter(order_number=candidate).exists():
            return candidate


def home(request):
    popular_products = Product.objects.prefetch_related("images")[:4]
    top_reviews = ProductReview.objects.select_related("product").order_by("-rating", "-created_at")[:3]
    return render(
        request,
        "shop/home.html",
        {
            "popular_products": popular_products,
            "top_reviews": top_reviews,
            "task_labels": TASK_LABELS,
            "user_favorite_ids": _favorite_ids(request),
            "page_key": "home",
        },
    )


def catalog(request):
    products = Product.objects.prefetch_related("images").all()
    all_prices = [product.price for product in products]
    default_min = min(all_prices) if all_prices else Decimal("0")
    default_max = max(all_prices) if all_prices else Decimal("0")

    try:
        price_min = Decimal(request.GET.get("price_min", default_min))
    except Exception:
        price_min = default_min
    try:
        price_max = Decimal(request.GET.get("price_max", default_max))
    except Exception:
        price_max = default_max

    brand = request.GET.get("brand", "").strip()
    memory = int(request.GET.get("memory") or 0)
    camera = int(request.GET.get("camera") or 0)
    task = request.GET.get("task", "").strip()
    sort = request.GET.get("sort", "popular")

    filtered = []
    for product in products:
        if product.price < price_min or product.price > price_max:
            continue
        if brand and product.brand != brand:
            continue
        if memory and product.memory_gb < memory:
            continue
        if camera and product.camera_mp < camera:
            continue
        if task and task not in (product.tasks or []):
            continue
        filtered.append(product)

    if sort == "new":
        filtered.sort(key=lambda x: x.release_date or date.min, reverse=True)
    elif sort == "cheaper":
        filtered.sort(key=lambda x: x.price)
    elif sort == "expensive":
        filtered.sort(key=lambda x: x.price, reverse=True)
    else:
        filtered.sort(key=lambda x: x.popularity, reverse=True)

    brands = sorted({product.brand for product in products})
    return render(
        request,
        "shop/catalog.html",
        {
            "products": filtered,
            "task_labels": TASK_LABELS,
            "brands": brands,
            "user_favorite_ids": _favorite_ids(request),
            "page_key": "catalog",
            "filters": {
                "price_min": price_min,
                "price_max": price_max,
                "default_min": default_min,
                "default_max": default_max,
                "brand": brand,
                "memory": memory,
                "camera": camera,
                "task": task,
                "sort": sort,
            },
        },
    )


def categories(request):
    all_products = list(Product.objects.prefetch_related("images").all())
    cards = []
    descriptions = {
        "games": "Максимальная производительность и экран 120/144Hz.",
        "photo": "Камеры с OIS, ночной режим и чистая цветопередача.",
        "study": "Долгая автономность и оптимальная цена.",
        "work": "Память, стабильность и удобная многозадачность.",
    }
    for key, label in TASK_LABELS.items():
        options = [product for product in all_products if key in (product.tasks or [])]
        top_product = sorted(options, key=lambda x: x.popularity, reverse=True)[0] if options else None
        cards.append(
            {
                "key": key,
                "title": label,
                "description": descriptions[key],
                "top_product": top_product,
            }
        )
    return render(request, "shop/categories.html", {"cards": cards, "page_key": "categories"})


def credit(request):
    price = request.GET.get("price", "")
    return render(request, "shop/credit.html", {"price": price, "page_key": "credit"})


def product_detail(request, slug):
    product = get_object_or_404(
        Product.objects.prefetch_related("images", "reviews", "price_history"),
        slug=slug,
    )
    comparisons = list(Product.objects.exclude(id=product.id).all())
    comparisons.sort(
        key=lambda x: abs(x.price - product.price) + Decimal(abs(x.camera_mp - product.camera_mp) * 100)
    )
    comparisons = comparisons[:3]
    history = list(product.price_history.order_by("date"))
    history_labels = [entry.date.strftime("%b %y") for entry in history]
    history_prices = [float(entry.price) for entry in history]
    return render(
        request,
        "shop/product_detail.html",
        {
            "product": product,
            "comparisons": comparisons,
            "task_labels": TASK_LABELS,
            "history_labels": history_labels,
            "history_prices": history_prices,
            "user_favorite_ids": _favorite_ids(request),
            "page_key": "item",
        },
    )


def basket(request):
    items = get_cart_items(request)
    subtotal = cart_subtotal(items)
    profile = request.user.profile if request.user.is_authenticated else None
    available_bonuses = profile.bonus_points if profile else 0
    max_bonus = max_bonus_allowed(available_bonuses, subtotal)
    applied_bonus = min(max_bonus, get_bonus_use(request))
    set_bonus_use(request, applied_bonus)
    total = max(subtotal - Decimal(applied_bonus), Decimal("0"))
    return render(
        request,
        "shop/basket.html",
        {
            "items": items,
            "subtotal": subtotal,
            "applied_bonus": applied_bonus,
            "total": total,
            "max_bonus": max_bonus,
            "available_bonuses": available_bonuses,
            "page_key": "basket",
        },
    )


@require_POST
def cart_add(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    try:
        qty = int(request.POST.get("qty", 1))
    except (TypeError, ValueError):
        qty = 1
    qty = min(max(qty, 1), 9)
    cart_map = get_cart_map(request)
    cart_map[product.id] = min(cart_map.get(product.id, 0) + qty, 9)
    save_cart_map(request, cart_map)
    messages.success(request, f"{product.name} добавлен в корзину")
    return _redirect_back(request, "catalog")


@require_POST
def cart_update(request, product_id):
    cart_map = get_cart_map(request)
    if product_id not in cart_map:
        return redirect("basket")
    action = request.POST.get("action")
    if action == "inc":
        cart_map[product_id] = min(cart_map[product_id] + 1, 9)
    elif action == "dec":
        cart_map[product_id] = max(cart_map[product_id] - 1, 0)
        if cart_map[product_id] == 0:
            del cart_map[product_id]
    else:
        try:
            qty = int(request.POST.get("qty", cart_map[product_id]))
        except (TypeError, ValueError):
            qty = cart_map[product_id]
        qty = min(max(qty, 0), 9)
        if qty == 0:
            del cart_map[product_id]
        else:
            cart_map[product_id] = qty
    save_cart_map(request, cart_map)
    return redirect("basket")


@require_POST
def cart_remove(request, product_id):
    cart_map = get_cart_map(request)
    cart_map.pop(product_id, None)
    save_cart_map(request, cart_map)
    return redirect("basket")


@login_required
@require_POST
def cart_apply_bonus(request):
    items = get_cart_items(request)
    subtotal = cart_subtotal(items)
    max_bonus = max_bonus_allowed(request.user.profile.bonus_points, subtotal)
    try:
        requested = int(request.POST.get("bonus", 0))
    except (TypeError, ValueError):
        requested = 0
    set_bonus_use(request, min(max_bonus, max(0, requested)))
    return redirect("basket")


@login_required
def order(request):
    items = get_cart_items(request)
    if not items:
        messages.warning(request, "Корзина пуста. Добавьте товары перед оформлением заказа.")
        return redirect("basket")

    profile = request.user.profile
    subtotal = cart_subtotal(items)
    max_bonus = max_bonus_allowed(profile.bonus_points, subtotal)
    bonus_used = min(max_bonus, get_bonus_use(request))
    set_bonus_use(request, bonus_used)
    total = max(subtotal - Decimal(bonus_used), Decimal("0"))

    initial = {
        "customer_name": request.user.first_name or request.user.username,
        "phone": profile.phone,
        "email": request.user.email,
        "city": profile.city,
    }

    if request.method == "POST":
        form = OrderForm(request.POST)
        if form.is_valid():
            with transaction.atomic():
                order_obj = form.save(commit=False)
                order_obj.user = request.user
                order_obj.order_number = _generate_order_number()
                order_obj.subtotal = subtotal
                order_obj.bonus_used = bonus_used
                order_obj.total = total
                order_obj.save()

                order_items = [
                    OrderItem(
                        order=order_obj,
                        product=item["product"],
                        qty=item["qty"],
                        price=item["product"].price,
                    )
                    for item in items
                ]
                OrderItem.objects.bulk_create(order_items)

                if bonus_used > 0:
                    profile.bonus_points = max(profile.bonus_points - bonus_used, 0)
                    BonusTransaction.objects.create(
                        profile=profile,
                        points=-bonus_used,
                        action=f"Списание при заказе {order_obj.order_number}",
                        order=order_obj,
                    )

                bonus_earned = int(total * Decimal("0.03"))
                if bonus_earned > 0:
                    profile.bonus_points += bonus_earned
                    BonusTransaction.objects.create(
                        profile=profile,
                        points=bonus_earned,
                        action=f"Начисление за заказ {order_obj.order_number}",
                        order=order_obj,
                    )

                profile.phone = order_obj.phone
                profile.city = order_obj.city
                profile.save()

                request.user.first_name = order_obj.customer_name
                request.user.email = order_obj.email
                request.user.save(update_fields=["first_name", "email"])

            save_cart_map(request, {})
            clear_bonus_use(request)
            messages.success(
                request,
                f"Заказ {order_obj.order_number} создан. Начислено бонусов: +{bonus_earned}.",
            )
            return redirect("profile")
    else:
        form = OrderForm(initial=initial)

    return render(
        request,
        "shop/order.html",
        {
            "form": form,
            "items": items,
            "subtotal": subtotal,
            "bonus_used": bonus_used,
            "total": total,
            "page_key": "order",
        },
    )


@login_required
def profile(request):
    profile_obj = request.user.profile
    if request.method == "POST":
        form = ProfileForm(request.POST)
        if form.is_valid():
            request.user.first_name = form.cleaned_data["name"].strip()
            request.user.email = form.cleaned_data["email"].strip()
            request.user.save(update_fields=["first_name", "email"])
            profile_obj.phone = form.cleaned_data["phone"].strip()
            profile_obj.city = form.cleaned_data["city"].strip()
            profile_obj.save(update_fields=["phone", "city"])
            messages.success(request, "Профиль обновлен")
            return redirect("profile")
    else:
        form = ProfileForm(
            initial={
                "name": request.user.first_name,
                "phone": profile_obj.phone,
                "email": request.user.email,
                "city": profile_obj.city,
            }
        )

    orders = request.user.orders.all()
    favorite_ids = Favorite.objects.filter(user=request.user).values_list("product_id", flat=True)
    favorites = Product.objects.filter(id__in=list(favorite_ids)).prefetch_related("images")
    return render(
        request,
        "shop/profile.html",
        {
            "form": form,
            "orders": orders,
            "favorites": favorites,
            "profile_obj": profile_obj,
            "task_labels": TASK_LABELS,
            "user_favorite_ids": _favorite_ids(request),
            "page_key": "profile",
        },
    )


@login_required
def bonus(request):
    profile_obj = request.user.profile
    transactions = profile_obj.bonus_transactions.select_related("order").all()
    return render(
        request,
        "shop/bonus.html",
        {
            "profile_obj": profile_obj,
            "transactions": transactions,
            "page_key": "bonus",
        },
    )


@login_required
def referral(request):
    profile_obj = request.user.profile
    referral_link = request.build_absolute_uri(f"/r/{profile_obj.referral_code}/")
    return render(
        request,
        "shop/referral.html",
        {
            "profile_obj": profile_obj,
            "referral_link": referral_link,
            "page_key": "referral",
        },
    )


@login_required
@require_POST
def favorite_toggle(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    fav, created = Favorite.objects.get_or_create(user=request.user, product=product)
    if not created:
        fav.delete()
        messages.info(request, "Удалено из избранного")
    else:
        messages.success(request, "Добавлено в избранное")
    return _redirect_back(request, "catalog")


def register(request):
    if request.user.is_authenticated:
        return redirect("profile")
    if request.method == "POST":
        form = RegisterForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            messages.success(request, "Аккаунт создан")
            return redirect("profile")
    else:
        form = RegisterForm()
    return render(request, "shop/register.html", {"form": form, "page_key": ""})


def referral_landing(request, code):
    request.session["referral_code"] = str(code)
    messages.info(request, "Реферальная ссылка применена. Оформите заказ, чтобы активировать бонусы.")
    return redirect("catalog")

# Create your views here.
