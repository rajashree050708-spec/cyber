from rest_framework import serializers
from .models import Activity, Incident, Vulnerability

class ActivitySerializer(serializers.ModelSerializer):
    id = serializers.SerializerMethodField()

    class Meta:
        model = Activity
        fields = ['id', 'action', 'target', 'user', 'timestamp', 'type']

    def get_id(self, obj):
        return str(obj.id)

class IncidentSerializer(serializers.ModelSerializer):
    # Ensure ID is represented as a string
    id = serializers.CharField()

    class Meta:
        model = Incident
        fields = ['id', 'title', 'description', 'status', 'priority', 'assignee', 'category', 'createdAt', 'updatedAt', 'affectedSystems']

class VulnerabilitySerializer(serializers.ModelSerializer):
    id = serializers.CharField()
    cvssScore = serializers.FloatField()

    class Meta:
        model = Vulnerability
        fields = ['id', 'cveId', 'title', 'severity', 'cvssScore', 'patchStatus', 'affectedAssets', 'discoveredAt', 'dueDate', 'description']
