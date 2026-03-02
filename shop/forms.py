from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.forms import UserCreationForm

from .models import Order

User = get_user_model()


class RegisterForm(UserCreationForm):
    email = forms.EmailField(required=True, label="Email")
    name = forms.CharField(max_length=150, label="Имя")

    class Meta(UserCreationForm.Meta):
        model = User
        fields = ("username", "name", "email")
        labels = {
            "username": "Логин",
        }

    def save(self, commit=True):
        user = super().save(commit=False)
        user.first_name = self.cleaned_data["name"].strip()
        user.email = self.cleaned_data["email"].strip()
        if commit:
            user.save()
        return user


class ProfileForm(forms.Form):
    name = forms.CharField(max_length=150, label="Имя")
    phone = forms.CharField(max_length=30, label="Телефон")
    email = forms.EmailField(label="Email")
    city = forms.CharField(max_length=100, label="Город")


class OrderForm(forms.ModelForm):
    class Meta:
        model = Order
        fields = (
            "customer_name",
            "phone",
            "email",
            "city",
            "address",
            "delivery",
            "payment",
        )
        labels = {
            "customer_name": "ФИО",
            "phone": "Телефон",
            "email": "Email",
            "city": "Город",
            "address": "Адрес доставки",
            "delivery": "Способ доставки",
            "payment": "Способ оплаты",
        }
        widgets = {
            "address": forms.Textarea(attrs={"rows": 3}),
        }
