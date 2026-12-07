from django.contrib import admin
from .models import Notification

@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ('fileName', 'userName', 'malwareName', 'severity', 'isRead', 'createdAt')
    list_filter = ('severity', 'isRead', 'createdAt')
    search_fields = ('fileName', 'userName', 'malwareName')
    ordering = ('-createdAt',)
    list_editable = ('isRead',)
