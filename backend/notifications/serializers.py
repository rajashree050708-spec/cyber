from rest_framework import serializers
from .models import Notification

class NotificationSerializer(serializers.ModelSerializer):
    id = serializers.SerializerMethodField()
    _id = serializers.SerializerMethodField()

    class Meta:
        model = Notification
        fields = ['id', '_id', 'fileName', 'userName', 'malwareName', 'severity', 'isRead', 'createdAt']

    def get_id(self, obj):
        return str(obj.id)

    def get__id(self, obj):
        return str(obj.id)
