from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView
from django.views.decorators.cache import never_cache

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', never_cache(TemplateView.as_view(template_name='index.html')), name='home'),
    path('login/', never_cache(TemplateView.as_view(template_name='login.html')), name='login'),
    path('register/', never_cache(TemplateView.as_view(template_name='register.html')), name='register'),
    path('dashboard/', never_cache(TemplateView.as_view(template_name='dashboard.html')), name='dashboard'),
    path('users/', include('chat.urls_user')),
    path('chats/', include('chat.urls_chat')),
    path('conversation/', include('chat.urls_conversation')),
]
