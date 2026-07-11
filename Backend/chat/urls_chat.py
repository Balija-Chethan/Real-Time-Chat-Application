from django.urls import path
from . import views_chat

urlpatterns = [
    path('send/', views_chat.send_message, name='send_message'),
    path('', views_chat.get_messages, name='get_messages'),
    path('update/<int:id>/', views_chat.update_message, name='update_message'),
    path('delete/<int:id>/', views_chat.delete_message, name='delete_message'),
]
