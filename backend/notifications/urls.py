from django.urls import path
from . import views

urlpatterns = [
    path('admin/notifications', views.list_notifications, name='list_notifications'),
    path('admin/notifications/<str:pk>/read', views.mark_notification_as_read, name='mark_notification_as_read'),
    path('admin/notifications/<str:pk>', views.delete_notification, name='delete_notification'),
    path('admin/notify-user', views.notify_user, name='notify_user'),
]
