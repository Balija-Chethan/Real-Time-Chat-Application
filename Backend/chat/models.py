from django.db import models


class User(models.Model):
    user_id = models.AutoField(primary_key=True)
    full_name = models.CharField(max_length=100)
    username = models.CharField(max_length=50, unique=True)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128)
    profile_image = models.CharField(max_length=255, blank=True, default='')

    def __str__(self):
        return self.username

    def to_dict(self):
        return {
            'user_id': self.user_id,
            'full_name': self.full_name,
            'username': self.username,
            'email': self.email,
            'password': self.password,
            'profile_image': self.profile_image,
        }


class Chat(models.Model):
    chat_id = models.AutoField(primary_key=True)
    sender = models.CharField(max_length=50)
    receiver = models.CharField(max_length=50)
    message = models.TextField()
    sent_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.sender} -> {self.receiver}: {self.message[:30]}"

    def to_dict(self):
        return {
            'chat_id': self.chat_id,
            'sender': self.sender,
            'receiver': self.receiver,
            'message': self.message,
            'sent_at': self.sent_at.strftime('%Y-%m-%d %H:%M:%S'),
        }
