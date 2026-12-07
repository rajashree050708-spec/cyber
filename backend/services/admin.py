from django.contrib import admin
from .models import Service

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('name', 'status', 'price', 'createdAt')
    list_filter = ('status', 'createdAt')
    search_fields = ('name', 'description')
    ordering = ('-createdAt',)
    list_editable = ('status', 'price')
