from django.contrib import admin
from .models import Category, Recipe, RecipeStep


class RecipeStepInline(admin.TabularInline):
    model = RecipeStep
    extra = 1 

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("id", "name")
    search_fields = ("name",)


@admin.register(Recipe)
class RecipeAdmin(admin.ModelAdmin):
    list_display = (
        "id", 
        "title", 
        "author", 
        "category", 
        "cooking_time_minutes", 
        "difficulty"
    )
    
    search_fields = ("title", "author__username", "ingredients")
    
    list_filter = ("difficulty", "category")
    
    inlines = [RecipeStepInline]