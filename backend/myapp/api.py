from typing import List
from django.contrib.auth import authenticate, login, logout
from django.shortcuts import get_object_or_404
from django.db import transaction
from django.middleware.csrf import get_token
from ninja import NinjaAPI, File
from ninja.files import UploadedFile
from ninja.errors import HttpError
from ninja.security import SessionAuth
from ninja.pagination import paginate

from .models import *
from .schemas import * 

api = NinjaAPI()

session_auth = SessionAuth(csrf=False)

@api.get("/auth/csrf", response={200: MessageOut}, tags=["Auth"])
def get_csrf(request):
    get_token(request)
    return 200, {"message": "CSRF cookie установлена"}

@api.post("/auth/login", response={200: MessageOut}, tags=["Auth"])
def login_user(request, data: AuthIn):
    user = authenticate(request, username=data.username, password=data.password)
    if user is not None:
        login(request, user)
        return 200, {"message": "Успешный вход"}
    raise HttpError(401, "Неверный логин или пароль")

@api.post("/auth/logout", response={200: MessageOut}, auth=session_auth, tags=["Auth"])
def logout_user(request):
    logout(request)
    return 200, {"message": "Вы вышли из системы"}

@api.get("/categories/", response=List[CategoryOut], tags=["Categories"])
def list_categories(request):
    return Category.objects.all()

@api.get("/recipes/", response=List[RecipeListOut], tags=["Recipes"])
@paginate
def list_recipes(request):
    return Recipe.objects.all()

@api.get("/recipes/my", response=List[RecipeListOut], auth=session_auth, tags=["Recipes"])
def list_my_recipes(request):
    return Recipe.objects.filter(author=request.user)

@api.get("/recipes/{int:recipe_id}", response=RecipeDetailOut, tags=["Recipes"])
def get_recipe(request, recipe_id: int):
    return get_object_or_404(Recipe.objects.select_related('author').prefetch_related('steps'), id=recipe_id)

@api.post("/recipes/", response={201: RecipeDetailOut}, auth=session_auth, tags=["Recipes"])
def create_recipe(request, data: RecipeIn):
    with transaction.atomic():
        recipe = Recipe.objects.create(
            author=request.user,
            category_id=data.category_id,
            title=data.title,
            cooking_time_minutes=data.cooking_time_minutes,
            difficulty=data.difficulty,
            calories=data.calories,
            ingredients=data.ingredients
        )
        
        steps_to_create = [
            RecipeStep(recipe=recipe, **step.dict()) for step in data.steps
        ]
        if steps_to_create:
            RecipeStep.objects.bulk_create(steps_to_create)
            
    return 201, recipe

@api.post("/recipes/{int:recipe_id}/image", response={200: MessageOut}, auth=session_auth, tags=["Recipes"])
def upload_recipe_image(request, recipe_id: int, image: UploadedFile = File(...)):
    recipe = get_object_or_404(Recipe, id=recipe_id, author=request.user)
    recipe.main_image.save(image.name, image, save=True)
    return 200, {"message": "Картинка успешно загружена"}

@api.delete("/recipes/{int:recipe_id}", response={200: MessageOut}, auth=session_auth, tags=["Recipes"])
def delete_recipe(request, recipe_id: int):
    recipe = get_object_or_404(Recipe, id=recipe_id, author=request.user)
    recipe.delete()
    return 200, {"message": "Рецепт успешно удален"}

@api.put("/recipes/{int:recipe_id}", response={200: RecipeDetailOut}, auth=session_auth, tags=["Recipes"])
def update_recipe(request, recipe_id: int, data: RecipeIn):
    recipe = get_object_or_404(Recipe, id=recipe_id, author=request.user)
    
    with transaction.atomic():
        recipe.category_id = data.category_id
        recipe.title = data.title
        recipe.cooking_time_minutes = data.cooking_time_minutes
        recipe.difficulty = data.difficulty
        recipe.calories = data.calories
        recipe.ingredients = data.ingredients
        recipe.save()
        
        recipe.steps.all().delete()
        
        steps_to_create = [
            RecipeStep(recipe=recipe, **step.dict()) for step in data.steps
        ]
        if steps_to_create:
            RecipeStep.objects.bulk_create(steps_to_create)
            
    return 200, get_object_or_404(Recipe.objects.select_related('author').prefetch_related('steps'), id=recipe_id)
