from django.contrib import admin
from .models import User, Chat

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['user_id', 'full_name', 'username', 'email']

@admin.register(Chat)
class ChatAdmin(admin.ModelAdmin):
    list_display = ['chat_id', 'sender', 'receiver', 'message', 'sent_at']
