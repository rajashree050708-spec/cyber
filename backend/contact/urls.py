from django.urls import path
from . import views

urlpatterns = [
    path('messages/consultation', views.submit_consultation, name='submit_consultation'),
    path('messages/contact', views.submit_contact, name='submit_contact'),
    path('messages/inbox', views.get_inbox_messages, name='inbox_messages'),
    path('messages/<str:pk>/read', views.mark_message_as_read, name='mark_message_as_read'),
]
