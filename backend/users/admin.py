from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser

@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    list_display = ('username', 'email', 'role', 'department', 'status', 'mfaEnabled', 'lastActive', 'is_staff')
    list_filter = ('role', 'status', 'mfaEnabled', 'is_staff', 'is_superuser', 'is_active')
    search_fields = ('username', 'email', 'department')
    ordering = ('username',)
    
    fieldsets = UserAdmin.fieldsets + (
        ('Custom Info', {'fields': ('role', 'department', 'status', 'mfaEnabled', 'lastActive', 'phone')}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Custom Info', {'fields': ('role', 'department', 'status', 'mfaEnabled', 'phone')}),
    )
