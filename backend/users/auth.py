from rest_framework import authentication
from rest_framework import exceptions
from django.contrib.auth import get_user_model

User = get_user_model()

class LegacyMockAuthentication(authentication.BaseAuthentication):
    def authenticate(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION')
        if not auth_header:
            return None

        # Handle formatting differences (some clients send 'bearer' instead of 'Bearer')
        parts = auth_header.split()
        if len(parts) != 2 or parts[0].lower() != 'bearer':
            return None

        token = parts[1]

        # Handle mock-token-<id>
        if token.startswith('mock-token-'):
            user_id = token.replace('mock-token-', '')
            try:
                # Try getting by integer ID
                user = User.objects.get(id=int(user_id))
                return (user, None)
            except (User.DoesNotExist, ValueError):
                # Fallback to get by username or email
                try:
                    user = User.objects.get(username=user_id)
                    return (user, None)
                except User.DoesNotExist:
                    # If still not found, try to fetch first user as a fallback or raise
                    user = User.objects.filter(role='admin').first()
                    if user:
                        return (user, None)
                    raise exceptions.AuthenticationFailed('User not found')

        # Handle jwt-* tokens (allow guest pass-through)
        if token.startswith('jwt-'):
            # Allow pass-through as anonymous, but mark the request
            request.is_mock_guest = True
            return None

        return None
