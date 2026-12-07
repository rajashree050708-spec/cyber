from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Notification
from .serializers import NotificationSerializer

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_notifications(request):
    notifications = Notification.objects.all()
    serializer = NotificationSerializer(notifications, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def mark_notification_as_read(request, pk):
    try:
        notification = Notification.objects.get(pk=pk)
    except (Notification.DoesNotExist, ValueError):
        return Response({'message': 'Notification not found'}, status=status.HTTP_404_NOT_FOUND)

    notification.isRead = True
    notification.save()
    serializer = NotificationSerializer(notification)
    return Response(serializer.data)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_notification(request, pk):
    try:
        notification = Notification.objects.get(pk=pk)
    except (Notification.DoesNotExist, ValueError):
        return Response({'message': 'Notification not found'}, status=status.HTTP_404_NOT_FOUND)

    notification.delete()
    return Response({'message': 'Notification deleted'})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def notify_user(request):
    data = request.data
    user_name = data.get('userName')
    message = data.get('message')

    if not user_name or not message:
        return Response({'message': 'User name and message are required'}, status=status.HTTP_400_BAD_REQUEST)

    print(f"Sending warning message to user {user_name}: {message}")

    return Response({
        'message': f"Warning message sent to {user_name}"
    })
