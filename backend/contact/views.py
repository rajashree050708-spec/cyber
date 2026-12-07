from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from .models import InboxMessage
from .serializers import InboxMessageSerializer

@api_view(['POST'])
@permission_classes([AllowAny])
def submit_consultation(request):
    data = request.data
    name = data.get('name', 'Anonymous')
    email = data.get('email', '')
    phone = data.get('phone', '')
    company = data.get('company', '')
    service = data.get('service', '')
    message = data.get('message', '')

    InboxMessage.objects.create(
        type='consultation',
        label='There is a consultation from user',
        name=name,
        email=email,
        phone=phone,
        company=company,
        service=service,
        message=message
    )

    return Response({
        'success': True,
        'message': 'Consultation request received'
    }, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([AllowAny])
def submit_contact(request):
    data = request.data
    name = data.get('name', 'Anonymous')
    email = data.get('email', '')
    phone = data.get('phone', '')
    reason = data.get('reason', '')
    subject = data.get('subject', '')
    message = data.get('message', '')

    InboxMessage.objects.create(
        type='contact',
        label='There is a message from user',
        name=name,
        email=email,
        phone=phone,
        reason=reason,
        subject=subject,
        message=message
    )

    return Response({
        'success': True,
        'message': 'Message received'
    }, status=status.HTTP_201_CREATED)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_inbox_messages(request):
    messages = InboxMessage.objects.all()
    serializer = InboxMessageSerializer(messages, many=True)
    return Response(serializer.data)

@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def mark_message_as_read(request, pk):
    try:
        msg = InboxMessage.objects.get(pk=pk)
    except (InboxMessage.DoesNotExist, ValueError):
        return Response({'message': 'Message not found'}, status=status.HTTP_404_NOT_FOUND)

    msg.read = True
    msg.save()
    return Response({'success': True})
