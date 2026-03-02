from django.contrib import admin

from .models import (
    BonusTransaction,
    Favorite,
    Order,
    OrderItem,
    Product,
    ProductImage,
    ProductPriceHistory,
    ProductReview,
    Profile,
)


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


class ProductPriceHistoryInline(admin.TabularInline):
    model = ProductPriceHistory
    extra = 0


class ProductReviewInline(admin.TabularInline):
    model = ProductReview
    extra = 0


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "brand", "price", "memory_gb", "camera_mp", "popularity", "is_credit0")
    list_filter = ("brand", "is_credit0")
    search_fields = ("name", "brand", "slug")
    prepopulated_fields = {"slug": ("name",)}
    inlines = [ProductImageInline, ProductPriceHistoryInline, ProductReviewInline]


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "phone", "city", "bonus_points", "referral_code")
    search_fields = ("user__username", "user__email", "phone", "referral_code")


@admin.register(Favorite)
class FavoriteAdmin(admin.ModelAdmin):
    list_display = ("user", "product", "created_at")
    list_filter = ("created_at",)
    search_fields = ("user__username", "product__name")


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("order_number", "user", "status", "total", "bonus_used", "created_at")
    list_filter = ("status", "delivery", "payment", "created_at")
    search_fields = ("order_number", "user__username", "customer_name", "phone", "email")
    inlines = [OrderItemInline]


@admin.register(BonusTransaction)
class BonusTransactionAdmin(admin.ModelAdmin):
    list_display = ("profile", "points", "action", "order", "created_at")
    list_filter = ("created_at",)
    search_fields = ("profile__user__username", "action", "order__order_number")

# Register your models here.
