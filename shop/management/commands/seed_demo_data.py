from datetime import date
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.db import transaction

from shop.models import (
    BonusTransaction,
    Order,
    OrderItem,
    Product,
    ProductImage,
    ProductPriceHistory,
    ProductReview,
)

User = get_user_model()


DEMO_PRODUCTS = [
    {
        "slug": "nova-x9-pro",
        "name": "TechZone Nova X9 Pro",
        "brand": "TechZone",
        "memory_gb": 512,
        "camera_mp": 200,
        "price": Decimal("129990"),
        "old_price": Decimal("139990"),
        "tasks": ["games", "photo", "work"],
        "badge": "Лучший для игр",
        "is_credit0": True,
        "release_date": date(2026, 1, 20),
        "popularity": 99,
        "specs": {
            "Дисплей": "6.8 AMOLED 144Hz",
            "Процессор": "TZ Quantum 3",
            "Память": "512 ГБ / 16 ГБ",
            "Камера": "200 МП",
            "Аккумулятор": "5600 мАч",
            "Зарядка": "120W",
        },
        "images": [
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80",
        ],
        "history": [149990, 145990, 141990, 137990, 133990, 129990],
        "reviews": [
            ("Илья К.", 5, "120 FPS в играх без просадок."),
            ("Диана М.", 5, "Экран и звук очень премиальные."),
            ("Роман П.", 4, "Зарядка реально быстрая."),
        ],
    },
    {
        "slug": "pixelis-photomax-8",
        "name": "Pixelis PhotoMax 8",
        "brand": "Pixelis",
        "memory_gb": 256,
        "camera_mp": 180,
        "price": Decimal("99990"),
        "old_price": Decimal("109990"),
        "tasks": ["photo", "work"],
        "badge": "Лучший для фото",
        "is_credit0": True,
        "release_date": date(2025, 12, 14),
        "popularity": 92,
        "specs": {
            "Дисплей": "6.7 OLED 120Hz",
            "Процессор": "PixelCore P2",
            "Память": "256 ГБ / 12 ГБ",
            "Камера": "180 МП + OIS",
            "Аккумулятор": "5000 мАч",
            "Зарядка": "90W",
        },
        "images": [
            "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80",
        ],
        "history": [119990, 115990, 112990, 108990, 104990, 99990],
        "reviews": [
            ("Алина Т.", 5, "Ночные фото на уровне флагманов."),
            ("Максим В.", 4, "Отличный стабилизатор видео."),
            ("Олег С.", 5, "Лучший для контента."),
        ],
    },
    {
        "slug": "samsung-galaxy-s26",
        "name": "Samsung Galaxy S26",
        "brand": "Samsung",
        "memory_gb": 256,
        "camera_mp": 108,
        "price": Decimal("109990"),
        "old_price": Decimal("119990"),
        "tasks": ["games", "photo", "work"],
        "badge": "Баланс флагмана",
        "is_credit0": True,
        "release_date": date(2026, 1, 30),
        "popularity": 95,
        "specs": {
            "Дисплей": "6.7 AMOLED 120Hz",
            "Процессор": "Exynos Z6",
            "Память": "256 ГБ / 12 ГБ",
            "Камера": "108 МП",
            "Аккумулятор": "5100 мАч",
            "Зарядка": "65W",
        },
        "images": [
            "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80",
        ],
        "history": [123990, 121990, 118990, 115990, 112990, 109990],
        "reviews": [
            ("Денис Р.", 5, "Сильный во всех задачах."),
            ("Мария Е.", 4, "Автономность на день+."),
            ("Никита Ш.", 5, "Экран отличный."),
        ],
    },
    {
        "slug": "apple-iphone-15-pro",
        "name": "Apple iPhone 15 Pro",
        "brand": "Apple",
        "memory_gb": 256,
        "camera_mp": 96,
        "price": Decimal("124990"),
        "old_price": Decimal("132990"),
        "tasks": ["photo", "work", "study"],
        "badge": "Премиум выбор",
        "is_credit0": False,
        "release_date": date(2025, 10, 8),
        "popularity": 94,
        "specs": {
            "Дисплей": "6.1 120Hz",
            "Процессор": "A19 Pro",
            "Память": "256 ГБ",
            "Камера": "48 МП",
            "Аккумулятор": "4600 мАч",
            "Зарядка": "35W",
        },
        "images": [
            "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1705685323048-93189f94b5f8?auto=format&fit=crop&w=800&q=80",
        ],
        "history": [139990, 136990, 133990, 129990, 126990, 124990],
        "reviews": [
            ("Артур Ф.", 5, "Очень стабильный смартфон."),
            ("Жанна И.", 4, "Компактный и удобный."),
            ("Виктор Л.", 5, "Для работы отлично."),
        ],
    },
    {
        "slug": "xiaomi-redmi-turbo-5",
        "name": "Xiaomi Redmi Turbo 5",
        "brand": "Xiaomi",
        "memory_gb": 256,
        "camera_mp": 64,
        "price": Decimal("56990"),
        "old_price": Decimal("62990"),
        "tasks": ["games", "study"],
        "badge": "Лучший в бюджете",
        "is_credit0": True,
        "release_date": date(2025, 11, 3),
        "popularity": 90,
        "specs": {
            "Дисплей": "6.67 OLED 144Hz",
            "Процессор": "Snapdragon T5",
            "Память": "256 ГБ / 12 ГБ",
            "Камера": "64 МП",
            "Аккумулятор": "5200 мАч",
            "Зарядка": "67W",
        },
        "images": [
            "https://images.unsplash.com/photo-1520923642038-b4259acecbd7?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1593344484962-796055d4a3a4?auto=format&fit=crop&w=800&q=80",
        ],
        "history": [69990, 66990, 63990, 60990, 58990, 56990],
        "reviews": [
            ("Егор Н.", 5, "Мощный за свою цену."),
            ("Полина Д.", 4, "Для учебы супер."),
            ("Глеб А.", 4, "Хорошая автономность."),
        ],
    },
    {
        "slug": "oneplus-work-12",
        "name": "OnePlus Work 12",
        "brand": "OnePlus",
        "memory_gb": 512,
        "camera_mp": 80,
        "price": Decimal("78990"),
        "old_price": Decimal("85990"),
        "tasks": ["work", "study"],
        "badge": "Оптимален для работы",
        "is_credit0": True,
        "release_date": date(2025, 9, 18),
        "popularity": 87,
        "specs": {
            "Дисплей": "6.73 LTPO 120Hz",
            "Процессор": "Snapdragon W12",
            "Память": "512 ГБ / 12 ГБ",
            "Камера": "80 МП",
            "Аккумулятор": "5400 мАч",
            "Зарядка": "100W",
        },
        "images": [
            "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1598327106026-d9521da673d1?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1533228876829-65c94e7b5025?auto=format&fit=crop&w=800&q=80",
        ],
        "history": [89990, 87990, 85990, 82990, 80990, 78990],
        "reviews": [
            ("Кирилл Ж.", 5, "Отличная многозадачность."),
            ("Влада Ч.", 4, "Комфортный в работе."),
            ("Степан О.", 4, "Стабильный аппарат."),
        ],
    },
]


class Command(BaseCommand):
    help = "Загружает демо-товары, отзывы и историю цен в базу."

    def add_arguments(self, parser):
        parser.add_argument(
            "--reset",
            action="store_true",
            help="Удалить существующие заказы/товары перед загрузкой демо-данных.",
        )

    @transaction.atomic
    def handle(self, *args, **options):
        if options["reset"]:
            self.stdout.write("Очистка существующих данных...")
            OrderItem.objects.all().delete()
            Order.objects.all().delete()
            BonusTransaction.objects.all().delete()
            Product.objects.all().delete()

        self.stdout.write("Загрузка каталога...")
        self._seed_products()
        self._seed_demo_user()
        self.stdout.write(self.style.SUCCESS("Демо-данные загружены."))

    def _seed_products(self):
        history_dates = [
            date(2025, 9, 1),
            date(2025, 10, 1),
            date(2025, 11, 1),
            date(2025, 12, 1),
            date(2026, 1, 1),
            date(2026, 2, 1),
        ]
        for payload in DEMO_PRODUCTS:
            product, _ = Product.objects.update_or_create(
                slug=payload["slug"],
                defaults={
                    "name": payload["name"],
                    "brand": payload["brand"],
                    "memory_gb": payload["memory_gb"],
                    "camera_mp": payload["camera_mp"],
                    "price": payload["price"],
                    "old_price": payload["old_price"],
                    "tasks": payload["tasks"],
                    "badge": payload["badge"],
                    "is_credit0": payload["is_credit0"],
                    "release_date": payload["release_date"],
                    "popularity": payload["popularity"],
                    "specs": payload["specs"],
                },
            )
            product.images.all().delete()
            for index, image_url in enumerate(payload["images"]):
                ProductImage.objects.create(
                    product=product,
                    image_url=image_url,
                    is_main=index == 0,
                    sort_order=index,
                )

            product.price_history.all().delete()
            for index, price in enumerate(payload["history"]):
                ProductPriceHistory.objects.create(
                    product=product,
                    date=history_dates[index],
                    price=price,
                )

            product.reviews.all().delete()
            for author, rating, text in payload["reviews"]:
                ProductReview.objects.create(
                    product=product,
                    author_name=author,
                    rating=rating,
                    text=text,
                )

    def _seed_demo_user(self):
        user, created = User.objects.get_or_create(
            username="demo",
            defaults={"first_name": "Серик", "email": "serik@techzone.app"},
        )
        if created:
            user.set_password("demo12345")
            user.save()
        else:
            user.first_name = "Серик"
            user.email = "serik@techzone.app"
            user.save(update_fields=["first_name", "email"])

        profile = user.profile
        profile.phone = "+7 (700) 000-00-00"
        profile.city = "Алматы"
        profile.bonus_points = 2450
        profile.referral_invited = 18
        profile.referral_paid_users = 11
        profile.referral_earnings = Decimal("15800")
        profile.ensure_referral_code()
        profile.save()

        first_product = Product.objects.filter(slug="xiaomi-redmi-turbo-5").first()
        second_product = Product.objects.filter(slug="oneplus-work-12").first()
        if first_product and second_product:
            order_a, _ = Order.objects.update_or_create(
                order_number="TZ-910253",
                defaults={
                    "user": user,
                    "customer_name": user.first_name or user.username,
                    "phone": profile.phone,
                    "email": user.email,
                    "city": profile.city,
                    "address": "Алматы, ул. Абая, 10",
                    "delivery": Order.DELIVERY_COURIER,
                    "payment": Order.PAYMENT_CARD,
                    "subtotal": Decimal("75990"),
                    "bonus_used": 0,
                    "total": Decimal("75990"),
                    "status": Order.STATUS_DELIVERED,
                },
            )
            order_a.items.all().delete()
            OrderItem.objects.create(
                order=order_a,
                product=first_product,
                qty=1,
                price=first_product.price,
            )

            order_b, _ = Order.objects.update_or_create(
                order_number="TZ-903117",
                defaults={
                    "user": user,
                    "customer_name": user.first_name or user.username,
                    "phone": profile.phone,
                    "email": user.email,
                    "city": profile.city,
                    "address": "Алматы, мкр. Самал, 22",
                    "delivery": Order.DELIVERY_PICKUP,
                    "payment": Order.PAYMENT_CREDIT,
                    "subtotal": Decimal("53990"),
                    "bonus_used": 0,
                    "total": Decimal("53990"),
                    "status": Order.STATUS_DELIVERED,
                },
            )
            order_b.items.all().delete()
            OrderItem.objects.create(
                order=order_b,
                product=second_product,
                qty=1,
                price=second_product.price,
            )

        BonusTransaction.objects.filter(profile=profile).delete()
        order_a = Order.objects.filter(order_number="TZ-910253").first()
        order_b = Order.objects.filter(order_number="TZ-903117").first()
        BonusTransaction.objects.create(
            profile=profile,
            points=760,
            action="Начисление за заказ #TZ-910253",
            order=order_a,
        )
        BonusTransaction.objects.create(
            profile=profile,
            points=-350,
            action="Списание при заказе #TZ-903117",
            order=order_b,
        )
        BonusTransaction.objects.create(
            profile=profile,
            points=120,
            action="Бонус за отзыв",
        )
