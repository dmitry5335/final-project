from typing import List, Optional, Literal
from ninja import Schema

class AuthIn(Schema):
    username: str
    password: str

class MessageOut(Schema):
    message: str

class CategoryOut(Schema):
    id: int
    name: str

class RecipeStepOut(Schema):
    step_number: int
    instruction: str

class RecipeListOut(Schema):
    id: int
    title: str
    cooking_time_minutes: int
    difficulty: str
    main_image: Optional[str] = None

class AuthorOut(Schema):
    id: int
    username: str

class RecipeDetailOut(Schema):
    id: int
    title: str
    author: AuthorOut
    cooking_time_minutes: int
    difficulty: str
    calories: Optional[int]
    main_image: Optional[str] = None 
    ingredients: str
    steps: List[RecipeStepOut]

class RecipeStepIn(Schema):
    step_number: int
    instruction: str

class RecipeIn(Schema):
    category_id: int
    title: str
    cooking_time_minutes: int

    difficulty: Literal['EASY', 'MEDIUM', 'HARD'] = 'MEDIUM'
    
    calories: Optional[int] = None
    ingredients: str = ""
    steps: List[RecipeStepIn] = []
