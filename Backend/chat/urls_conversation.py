from django.urls import path
from . import views_conversation

urlpatterns = [
    path('', views_conversation.get_all_conversations, name='get_all_conversations'),
    path('<str:username>/', views_conversation.get_conversation, name='get_conversation'),
]
