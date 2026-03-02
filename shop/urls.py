from django.contrib.auth import views as auth_views
from django.urls import path

from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("r/<slug:code>/", views.referral_landing, name="referral_landing"),
    path("catalog/", views.catalog, name="catalog"),
    path("categories/", views.categories, name="categories"),
    path("credit/", views.credit, name="credit"),
    path("basket/", views.basket, name="basket"),
    path("order/", views.order, name="order"),
    path("profile/", views.profile, name="profile"),
    path("bonus/", views.bonus, name="bonus"),
    path("referral/", views.referral, name="referral"),
    path("products/<slug:slug>/", views.product_detail, name="product_detail"),
    path("favorite/<int:product_id>/toggle/", views.favorite_toggle, name="favorite_toggle"),
    path("cart/add/<int:product_id>/", views.cart_add, name="cart_add"),
    path("cart/update/<int:product_id>/", views.cart_update, name="cart_update"),
    path("cart/remove/<int:product_id>/", views.cart_remove, name="cart_remove"),
    path("cart/bonus/", views.cart_apply_bonus, name="cart_apply_bonus"),
    path("auth/register/", views.register, name="register"),
    path(
        "auth/login/",
        auth_views.LoginView.as_view(
            template_name="shop/login.html",
            extra_context={"page_key": ""},
        ),
        name="login",
    ),
    path("auth/logout/", auth_views.LogoutView.as_view(), name="logout"),
]
