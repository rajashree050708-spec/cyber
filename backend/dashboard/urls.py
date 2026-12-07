from django.urls import path
from . import views

urlpatterns = [
    path('reports/dashboard/', views.get_dashboard_data, name='dashboard_data'),
    path('incidents/', views.manage_incidents, name='manage_incidents'),
    path('vulnerabilities/', views.list_vulnerabilities, name='list_vulnerabilities'),
]
