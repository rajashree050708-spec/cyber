from django.urls import path
from . import views

urlpatterns = [
    path('auth/register/', views.register_user, name='register'),
    path('auth/login/', views.login_user, name='login'),
    path('auth/admin-login/', views.admin_login_user, name='admin_login'),
    path('auth/logout/', views.logout_user, name='logout'),
    path('auth/me/', views.get_profile, name='profile'),
    path('users/', views.list_users, name='users_list'),
    path('users/<str:pk>/', views.get_user_detail, name='user_detail'),
]
