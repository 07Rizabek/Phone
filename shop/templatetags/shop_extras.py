from decimal import Decimal

from django import template

register = template.Library()

TASK_LABELS = {
    "games": "Для игр",
    "photo": "Для фото",
    "study": "Для учебы",
    "work": "Для работы",
}


@register.filter
def money(value):
    if value is None:
        amount = Decimal("0")
    else:
        amount = Decimal(value)
    amount = int(round(amount))
    return f"{amount:,}".replace(",", " ") + " руб."


@register.filter
def task_label(value):
    return TASK_LABELS.get(value, value)


@register.filter
def stars(value):
    try:
        count = int(value)
    except (TypeError, ValueError):
        count = 0
    return "★" * max(0, min(count, 5))


@register.filter
def order_status_class(value):
    if value == "Принят":
        return "status-ok"
    if value == "Доставлен":
        return "status-ok"
    return ""
