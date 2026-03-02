from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from django.utils import timezone
from django.utils.crypto import get_random_string


class Product(models.Model):
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=255)
    brand = models.CharField(max_length=100)
    memory_gb = models.PositiveIntegerField()
    camera_mp = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    old_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    badge = models.CharField(max_length=100, blank=True)
    is_credit0 = models.BooleanField(default=False)
    release_date = models.DateField(null=True, blank=True)
    popularity = models.PositiveIntegerField(default=0)
    tasks = models.JSONField(default=list, blank=True)
    specs = models.JSONField(default=dict, blank=True)

    class Meta:
        ordering = ("-popularity", "-id")

    def __str__(self):
        return self.name

    @property
    def main_image(self):
        main = self.images.filter(is_main=True).first()
        return main or self.images.first()

    @property
    def average_rating(self):
        agg = self.reviews.aggregate(avg=models.Avg("rating"))
        return float(agg["avg"] or 0)


class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="images")
    image_url = models.URLField(max_length=500)
    is_main = models.BooleanField(default=False)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ("sort_order", "id")

    def __str__(self):
        return f"{self.product.name} image"


class ProductPriceHistory(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="price_history")
    date = models.DateField(default=timezone.now)
    price = models.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        ordering = ("date", "id")
        unique_together = ("product", "date")

    def __str__(self):
        return f"{self.product.name} {self.date}: {self.price}"


class ProductReview(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="reviews")
    author_name = models.CharField(max_length=100)
    rating = models.PositiveSmallIntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        return f"{self.product.name} review by {self.author_name}"


class Profile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="profile")
    phone = models.CharField(max_length=30, blank=True)
    city = models.CharField(max_length=100, blank=True)
    bonus_points = models.IntegerField(default=0)
    referral_code = models.CharField(max_length=50, unique=True, blank=True)
    referral_invited = models.PositiveIntegerField(default=0)
    referral_paid_users = models.PositiveIntegerField(default=0)
    referral_earnings = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    def __str__(self):
        return f"Profile: {self.user.username}"

    def ensure_referral_code(self):
        if self.referral_code:
            return
        base = self.user.username.lower().replace(" ", "")[:18] or "techzone"
        while True:
            code = f"{base}-{get_random_string(6).lower()}"
            if not Profile.objects.filter(referral_code=code).exists():
                self.referral_code = code
                break


class Favorite(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="favorites")
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="favorited_by")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "product")
        ordering = ("-created_at",)

    def __str__(self):
        return f"{self.user.username} -> {self.product.name}"


class Order(models.Model):
    STATUS_NEW = "new"
    STATUS_PROCESSING = "processing"
    STATUS_DELIVERED = "delivered"

    DELIVERY_COURIER = "courier"
    DELIVERY_PICKUP = "pickup"
    DELIVERY_POST = "post"

    PAYMENT_CARD = "card"
    PAYMENT_CASH = "cash"
    PAYMENT_CREDIT = "credit"

    STATUS_CHOICES = [
        (STATUS_NEW, "Принят"),
        (STATUS_PROCESSING, "В обработке"),
        (STATUS_DELIVERED, "Доставлен"),
    ]
    DELIVERY_CHOICES = [
        (DELIVERY_COURIER, "Курьер"),
        (DELIVERY_PICKUP, "Самовывоз"),
        (DELIVERY_POST, "Почта"),
    ]
    PAYMENT_CHOICES = [
        (PAYMENT_CARD, "Картой онлайн"),
        (PAYMENT_CASH, "Наличными"),
        (PAYMENT_CREDIT, "Кредит"),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="orders")
    order_number = models.CharField(max_length=20, unique=True)
    customer_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=30)
    email = models.EmailField()
    city = models.CharField(max_length=100)
    address = models.TextField()
    delivery = models.CharField(max_length=20, choices=DELIVERY_CHOICES)
    payment = models.CharField(max_length=20, choices=PAYMENT_CHOICES)
    subtotal = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    bonus_used = models.PositiveIntegerField(default=0)
    total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_NEW)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        return self.order_number


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    product = models.ForeignKey(Product, on_delete=models.PROTECT, related_name="order_items")
    qty = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        ordering = ("id",)

    def __str__(self):
        return f"{self.order.order_number} - {self.product.name}"


class BonusTransaction(models.Model):
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE, related_name="bonus_transactions")
    points = models.IntegerField()
    action = models.CharField(max_length=255)
    order = models.ForeignKey(Order, null=True, blank=True, on_delete=models.SET_NULL, related_name="bonus_transactions")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        sign = "+" if self.points > 0 else ""
        return f"{self.profile.user.username}: {sign}{self.points}"

# Create your models here.
