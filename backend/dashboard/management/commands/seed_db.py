import os
import json
from datetime import datetime
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.utils.timezone import make_aware
from django.conf import settings
from dashboard.models import Activity, Incident, Vulnerability
from contact.models import InboxMessage

User = get_user_model()

class Command(BaseCommand):
    help = 'Seeds database from the original Node.js database.json file'

    def handle(self, *args, **options):
        # Path to database.json (which is now in backend_node/database.json)
        db_json_path = os.path.join(settings.BASE_DIR, '..', 'backend_node', 'database.json')

        if not os.path.exists(db_json_path):
            self.stdout.write(self.style.ERROR(f"Could not find database.json at {db_json_path}"))
            return

        self.stdout.write(self.style.WARNING("Reading database.json..."))
        with open(db_json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        # Clear existing data to avoid duplicates
        self.stdout.write("Clearing existing records...")
        User.objects.exclude(username='admin').delete() # Keep superuser if any
        Activity.objects.all().delete()
        Incident.objects.all().delete()
        Vulnerability.objects.all().delete()
        InboxMessage.objects.all().delete()

        # Helper to parse ISO datetime
        def parse_date(date_str):
            if not date_str:
                return None
            try:
                dt = datetime.fromisoformat(date_str.replace('Z', '+00:00'))
                return dt
            except ValueError:
                return None

        # 1. Seed Users
        users_count = 0
        for u in data.get('users', []):
            name_parts = u.get('name', '').split(' ', 1)
            first_name = name_parts[0]
            last_name = name_parts[1] if len(name_parts) > 1 else ''
            
            # Create user (store plaintext password so check_password or raw check works)
            user = User.objects.create(
                id=int(u.get('id')) if u.get('id').isdigit() else None,
                username=u.get('email').lower().strip(),
                email=u.get('email').lower().strip(),
                password=u.get('password'), # Keep original plaintext password as fallback
                first_name=first_name,
                last_name=last_name,
                role=u.get('role', 'analyst'),
                department=u.get('department', 'Security Operations'),
                status=u.get('status', 'active'),
                mfaEnabled=u.get('mfaEnabled', False),
                lastActive=parse_date(u.get('lastActive')),
                phone=u.get('phone', '')
            )
            users_count += 1
        self.stdout.write(self.style.SUCCESS(f"Seeded {users_count} users successfully."))

        # 2. Seed Activities
        activities_count = 0
        for act in data.get('activities', []):
            Activity.objects.create(
                id=int(act.get('id')) if act.get('id').isdigit() else None,
                action=act.get('action'),
                target=act.get('target'),
                user=act.get('user'),
                timestamp=parse_date(act.get('timestamp')) or timezone.now(),
                type=act.get('type')
            )
            activities_count += 1
        self.stdout.write(self.style.SUCCESS(f"Seeded {activities_count} activities successfully."))

        # 3. Seed Incidents
        incidents_count = 0
        for inc in data.get('incidents', []):
            Incident.objects.create(
                id=inc.get('id'),
                title=inc.get('title'),
                description=inc.get('description', ''),
                status=inc.get('status', 'open'),
                priority=inc.get('priority', 'medium'),
                assignee=inc.get('assignee', ''),
                category=inc.get('category', 'General'),
                createdAt=parse_date(inc.get('createdAt')) or timezone.now(),
                updatedAt=parse_date(inc.get('updatedAt')) or timezone.now(),
                affectedSystems=inc.get('affectedSystems', 1)
            )
            incidents_count += 1
        self.stdout.write(self.style.SUCCESS(f"Seeded {incidents_count} incidents successfully."))

        # 4. Seed Vulnerabilities
        vulns_count = 0
        for v in data.get('vulnerabilities', []):
            Vulnerability.objects.create(
                id=v.get('id'),
                cveId=v.get('cveId'),
                title=v.get('title'),
                severity=v.get('severity'),
                cvssScore=v.get('cvssScore'),
                patchStatus=v.get('patchStatus', 'unpatched'),
                affectedAssets=v.get('affectedAssets', 0),
                discoveredAt=parse_date(v.get('discoveredAt')) or timezone.now(),
                dueDate=parse_date(v.get('dueDate')) or timezone.now(),
                description=v.get('description', '')
            )
            vulns_count += 1
        self.stdout.write(self.style.SUCCESS(f"Seeded {vulns_count} vulnerabilities successfully."))

        self.stdout.write(self.style.SUCCESS("Database seeding completed!"))
