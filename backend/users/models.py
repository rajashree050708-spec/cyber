from django.db import models
from django.contrib.auth.models import AbstractUser

class CustomUser(AbstractUser):
    # Role choices: admin, analyst, manager, viewer
    role = models.CharField(max_length=20, default='analyst')
    department = models.CharField(max_length=100, default='Security Operations')
    # Status choices: active, inactive
    status = models.CharField(max_length=20, default='active')
    mfaEnabled = models.BooleanField(default=False)
    lastActive = models.DateTimeField(null=True, blank=True)
    phone = models.CharField(max_length=20, blank=True, default='')

    # Use email as the username field if preferred, but since we have email and username,
    # we can set username = email to ensure uniqueness and compatibility
    
    def __str__(self):
        return self.email or self.username
