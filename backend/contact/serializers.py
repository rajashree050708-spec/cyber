from rest_framework import serializers
from .models import InboxMessage

class InboxMessageSerializer(serializers.ModelSerializer):
    id = serializers.SerializerMethodField()

    class Meta:
        model = InboxMessage
        fields = ['id', 'type', 'label', 'name', 'email', 'phone', 'company', 'service', 'reason', 'subject', 'message', 'read', 'createdAt']

    def get_id(self, obj):
        return str(obj.id)
