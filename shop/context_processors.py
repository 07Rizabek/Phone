from .cart import cart_count


def cart_state(request):
    return {
        "cart_count": cart_count(request),
    }
