from django.contrib import admin
from .models import Activity, Incident, Vulnerability

@admin.register(Activity)
class ActivityAdmin(admin.ModelAdmin):
    list_display = ('action', 'target', 'user', 'type', 'timestamp')
    list_filter = ('type', 'timestamp')
    search_fields = ('action', 'target', 'user')
    ordering = ('-timestamp',)

@admin.register(Incident)
class IncidentAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'status', 'priority', 'assignee', 'category', 'createdAt')
    list_filter = ('status', 'priority', 'category')
    search_fields = ('id', 'title', 'description', 'assignee')
    ordering = ('-createdAt',)
    list_editable = ('status', 'priority', 'assignee')

@admin.register(Vulnerability)
class VulnerabilityAdmin(admin.ModelAdmin):
    list_display = ('id', 'cveId', 'title', 'severity', 'cvssScore', 'patchStatus', 'discoveredAt')
    list_filter = ('severity', 'patchStatus')
    search_fields = ('id', 'cveId', 'title', 'description')
    ordering = ('id',)
    list_editable = ('patchStatus',)
