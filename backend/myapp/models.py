from django.db import models
from django.contrib.auth.models import User

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

class Recipe(models.Model):
    DIFFICULTY_CHOICES = [('EASY', 'Легко'),('MEDIUM', 'Средне'),('HARD', 'Сложно')]

    author = models.ForeignKey(User, on_delete=models.CASCADE)
    category = models.ForeignKey(Category, on_delete=models.PROTECT)
    title = models.CharField(max_length=255)
    cooking_time_minutes = models.PositiveIntegerField()
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES, default='MEDIUM')
    calories = models.PositiveIntegerField(null=True, blank=True)
    ingredients = models.TextField(blank=True) 
    main_image = models.ImageField(upload_to="recipes/main/",null=True, blank=True)

    def __str__(self):
        return self.title

class RecipeStep(models.Model):
    recipe = models.ForeignKey(Recipe, on_delete=models.CASCADE, related_name="steps")
    step_number = models.PositiveIntegerField()
    instruction = models.TextField()

    def __str__(self):
        return f"{self.recipe.title} - Шаг {self.step_number}"
