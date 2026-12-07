from django.contrib import admin
from .models import Report

@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = ('title', 'reportType', 'generatedBy', 'createdAt')
    list_filter = ('reportType', 'createdAt')
    search_fields = ('title', 'generatedBy', 'reportType')
    ordering = ('-createdAt',)
