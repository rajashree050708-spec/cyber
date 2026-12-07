from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password
from .serializers import CustomUserSerializer

# Import dashboard Activity model dynamically to avoid circular imports
def log_activity(action, target, user_name, type_str):
    try:
        from dashboard.models import Activity
        Activity.objects.create(
            action=action,
            target=target,
            user=user_name,
            type=type_str
        )
    except Exception as e:
        print("Error logging activity:", e)

User = get_user_model()

@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    data = request.data
    email = data.get('email')
    password = data.get('password')
    first_name = data.get('firstName')
    last_name = data.get('lastName')
    organization = data.get('organization', 'Security Operations')
    phone = data.get('phone', '')
    mfa_enabled = data.get('mfaEnabled', False)

    if not email or not password or not first_name or not last_name:
        return Response({'message': 'Email, password, first name and last name are required'}, status=status.HTTP_400_BAD_REQUEST)

    email = email.lower().strip()
    if User.objects.filter(email=email).exists():
        return Response({'message': 'User already exists with this email address'}, status=status.HTTP_400_BAD_REQUEST)

    # Create user
    user = User.objects.create(
        username=email,
        email=email,
        password=make_password(password),
        first_name=first_name,
        last_name=last_name,
        role='analyst',
        department=organization,
        status='active',
        mfaEnabled=mfa_enabled,
        phone=phone,
        lastActive=timezone.now()
    )

    full_name = f"{first_name} {last_name}".strip()
    # Log register & login activities
    log_activity('Registered new account', user.email, full_name, 'user')
    log_activity('Signed in to portal', 'Dashboard', full_name, 'system')

    serializer = CustomUserSerializer(user)
    token = f"mock-token-{user.id}"

    return Response({
        'message': 'User created successfully',
        'token': token,
        'user': serializer.data
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def login_user(request):
    data = request.data
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return Response({'message': 'Email and password are required'}, status=status.HTTP_400_BAD_REQUEST)

    email = email.lower().strip()
    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        return Response({'message': 'Invalid email or password'}, status=status.HTTP_418_IM_A_TEAPOT if False else status.HTTP_401_UNAUTHORIZED)

    # Verify password (support both Django hashed and legacy plaintext)
    if not (user.check_password(password) or user.password == password):
        return Response({'message': 'Invalid email or password'}, status=status.HTTP_401_UNAUTHORIZED)

    # Update active status & last active
    user.lastActive = timezone.now()
    user.status = 'active'
    user.save()

    full_name = f"{user.first_name} {user.last_name}".strip() or user.username
    log_activity('Signed in to portal', 'Dashboard', full_name, 'system')

    serializer = CustomUserSerializer(user)
    token = f"mock-token-{user.id}"

    return Response({
        'token': token,
        'user': serializer.data
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def admin_login_user(request):
    data = request.data
    email = data.get('email', '').strip()
    password = data.get('password', '')
    pin = data.get('pin', '').strip()

    if not email or not password or not pin:
        return Response({'message': 'Admin ID / Email, Passphrase, and Security PIN are all required.'}, status=status.HTTP_400_BAD_REQUEST)

    # Master admin credentials check
    norm_email = email.lower()
    if (norm_email in ['admin@email.com', 'admin', 'admin@cybershield.com']) and password == 'Admin@123' and pin == '1234':
        return Response({
            'token': f"jwt-admin-token-admin-{int(timezone.now().timestamp())}",
            'user': {
                'id': 'ADM-001',
                'name': 'System Administrator',
                'email': 'admin@email.com',
                'role': 'admin',
                'department': 'Security Operations'
            }
        })

    # Check CustomUser table
    user = None
    try:
        user = User.objects.get(email__iexact=email)
    except User.DoesNotExist:
        try:
            user = User.objects.get(username__iexact=email)
        except User.DoesNotExist:
            pass

    if user and (user.role == 'admin' or user.is_superuser or user.is_staff):
        if (user.check_password(password) or user.password == password) and pin == '1234':
            user.lastActive = timezone.now()
            user.status = 'active'
            user.save()
            log_activity('Admin System Override Login', 'Admin Dashboard', user.get_full_name() or user.username, 'admin')
            serializer = CustomUserSerializer(user)
            return Response({
                'token': f"jwt-admin-token-{user.id}-{int(timezone.now().timestamp())}",
                'user': serializer.data
            })

    return Response({'message': 'AUTHORIZATION FAILED. INVALID CREDENTIALS.'}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_user(request):
    user = request.user
    user.lastActive = timezone.now()
    user.save()

    full_name = f"{user.first_name} {user.last_name}".strip() or user.username
    log_activity('Signed out of portal', 'Login', full_name, 'system')

    return Response({'message': 'Logged out successfully'})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_profile(request):
    serializer = CustomUserSerializer(request.user)
    return Response(serializer.data)

@api_view(['GET'])
@authentication_classes([])
@permission_classes([AllowAny])
def list_users(request):
    users = User.objects.all().order_by('-date_joined')
    serializer = CustomUserSerializer(users, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_detail(request, pk):
    try:
        user = User.objects.get(pk=pk)
    except (User.DoesNotExist, ValueError):
        try:
            user = User.objects.get(username=pk)
        except User.DoesNotExist:
            return Response({'message': 'User not found'}, status=status.HTTP_404_NOT_FOUND)

    serializer = CustomUserSerializer(user)
    return Response(serializer.data)
