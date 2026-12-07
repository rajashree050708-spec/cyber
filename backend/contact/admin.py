from django.contrib import admin
from .models import InboxMessage

@admin.register(InboxMessage)
class InboxMessageAdmin(admin.ModelAdmin):
    list_display = ('type', 'name', 'email', 'subject', 'read', 'createdAt')
    list_filter = ('type', 'read', 'createdAt')
    search_fields = ('name', 'email', 'subject', 'message', 'company')
    ordering = ('-createdAt',)
    list_editable = ('read',)
