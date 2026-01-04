from django.db import models


class Category(models.Model):
    name = models.CharField("Category name", max_length=100)
    slug = models.SlugField("Slug", unique=True)

    def __str__(self):
        return self.name


class Size(models.Model):
    name = models.CharField(
        "Size",
        max_length=20,
        unique=True
    )

    def __str__(self):
        return self.name


class Color(models.Model):
    name = models.CharField(
        "Color name",
        max_length=50,
        unique=True
    )
    code = models.CharField(
        "HEX code",
        max_length=7,
        help_text="Example: #000000"
    )

    def __str__(self):
        return self.name

class Product(models.Model):
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name='products'
    )
    title = models.CharField(max_length=200)
    price = models.PositiveIntegerField()
    image = models.ImageField(upload_to="products/")
    description = models.TextField(blank=True)
    details = models.TextField(blank=True)  # ← ТВОЁ ПОЛЕ
    size = models.ForeignKey(Size, on_delete=models.SET_NULL, null=True, blank=True)
    colors = models.ManyToManyField(Color, blank=True)

    def __str__(self):
        return self.title
