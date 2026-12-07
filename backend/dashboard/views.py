import random
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.utils import timezone
from .models import Activity, Incident, Vulnerability
from .serializers import ActivitySerializer, IncidentSerializer, VulnerabilitySerializer

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_dashboard_data(request):
    open_incidents_count = Incident.objects.exclude(status__in=['resolved', 'closed']).count()
    critical_cves_count = Vulnerability.objects.filter(severity='critical').exclude(patchStatus='patched').count()
    resolved_count = Incident.objects.filter(status__in=['resolved', 'closed']).count()

    unpatched_vulns = Vulnerability.objects.exclude(patchStatus='patched')
    unpatched_score_sum = sum(float(v.cvssScore) for v in unpatched_vulns)
    risk_score = round(unpatched_score_sum * 1.5) or 48

    incidents = Incident.objects.all()
    activities = Activity.objects.all()

    inc_serializer = IncidentSerializer(incidents, many=True)
    act_serializer = ActivitySerializer(activities, many=True)

    # Replicate Node.js mock metrics logic
    incident_trend_data = [
        { 'name': 'Jan', 'incidents': 42, 'resolved': 38 },
        { 'name': 'Feb', 'incidents': 55, 'resolved': 51 },
        { 'name': 'Mar', 'incidents': 48, 'resolved': 45 },
        { 'name': 'Apr', 'incidents': 61, 'resolved': 58 },
        { 'name': 'May', 'incidents': 53, 'resolved': 50 },
        { 'name': 'Jun', 'incidents': len(incidents) * 8, 'resolved': resolved_count * 8 },
    ]

    severity_distribution = [
        { 'name': 'Critical', 'value': Vulnerability.objects.filter(severity='critical').count(), 'color': '#EF4444' },
        { 'name': 'High', 'value': Vulnerability.objects.filter(severity='high').count(), 'color': '#F59E0B' },
        { 'name': 'Medium', 'value': Vulnerability.objects.filter(severity='medium').count(), 'color': '#3B82F6' },
        { 'name': 'Low', 'value': Vulnerability.objects.filter(severity='low').count(), 'color': '#22C55E' },
    ]

    weekly_activity_data = [
        { 'name': 'Mon', 'alerts': 45, 'resolved': 38 },
        { 'name': 'Tue', 'alerts': 52, 'resolved': 48 },
        { 'name': 'Wed', 'alerts': 38, 'resolved': 35 },
        { 'name': 'Thu', 'alerts': 65, 'resolved': 58 },
        { 'name': 'Fri', 'alerts': 48, 'resolved': 44 },
        { 'name': 'Sat', 'alerts': 22, 'resolved': 20 },
        { 'name': 'Sun', 'alerts': len(activities), 'resolved': resolved_count },
    ]

    return Response({
        'stats': {
            'openIncidents': open_incidents_count,
            'criticalCves': critical_cves_count,
            'resolvedToday': resolved_count,
            'riskScore': risk_score
        },
        'incidents': inc_serializer.data,
        'activities': act_serializer.data,
        'incidentTrendData': incident_trend_data,
        'severityDistribution': severity_distribution,
        'weeklyActivityData': weekly_activity_data
    })

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def manage_incidents(request):
    if request.method == 'GET':
        incidents = Incident.objects.all()
        serializer = IncidentSerializer(incidents, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        data = request.data
        title = data.get('title')
        if not title:
            return Response({'message': 'Title is required'}, status=status.HTTP_400_BAD_REQUEST)

        description = data.get('description', '')
        priority = data.get('priority', 'medium')
        category = data.get('category', 'General')
        affected_systems = data.get('affectedSystems', 1)

        # Generate custom INC-2026-XXXX format ID
        rand_id = f"INC-2026-{random.randint(1000, 9999)}"
        # Ensure uniqueness
        while Incident.objects.filter(id=rand_id).exists():
            rand_id = f"INC-2026-{random.randint(1000, 9999)}"

        user = request.user
        assignee_name = f"{user.first_name} {user.last_name}".strip() or user.username

        incident = Incident.objects.create(
            id=rand_id,
            title=title,
            description=description,
            status='open',
            priority=priority,
            assignee=assignee_name,
            category=category,
            affectedSystems=int(affected_systems)
        )

        # Log activity
        Activity.objects.create(
            action='Created incident',
            target=incident.id,
            user=assignee_name,
            type='incident'
        )

        serializer = IncidentSerializer(incident)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_vulnerabilities(request):
    vulnerabilities = Vulnerability.objects.all()
    serializer = VulnerabilitySerializer(vulnerabilities, many=True)
    return Response(serializer.data)
