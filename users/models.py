from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.

class User(AbstractUser):
    nickname = models.CharField(max_length=10)
    phone = models.CharField()
    profile_image = models.ImageField(
        upload_to='profile/',
        null=True,
        blank=True,
        )
    bio = models.TextField(        
        null=True,
        blank=True,)
    website = models.TextField(
        null=True,
        blank=True,
    )
    gender = models.CharField()

    class Meta:
        db_table = 'users'
        verbose_name = '회원'
        verbose_name_plural = '회원리스트'