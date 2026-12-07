from django.db import models

class Activity(models.Model):
    action = models.CharField(max_length=255)
    target = models.CharField(max_length=255)
    user = models.CharField(max_length=255)
    timestamp = models.DateTimeField(auto_now_add=True)
    # types: incident, vulnerability, system, user
    type = models.CharField(max_length=50)

    class Meta:
        ordering = ['-timestamp']

class Incident(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True, default='')
    # statuses: open, investigating, contained, resolved, closed
    status = models.CharField(max_length=50, default='open')
    # priorities: low, medium, high, critical
    priority = models.CharField(max_length=50, default='medium')
    assignee = models.CharField(max_length=255)
    category = models.CharField(max_length=100, default='General')
    createdAt = models.DateTimeField(auto_now_add=True)
    updatedAt = models.DateTimeField(auto_now=True)
    affectedSystems = models.IntegerField(default=1)

    class Meta:
        ordering = ['-createdAt']

class Vulnerability(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    cveId = models.CharField(max_length=100)
    title = models.CharField(max_length=255)
    # severities: low, medium, high, critical
    severity = models.CharField(max_length=50)
    cvssScore = models.DecimalField(max_digits=3, decimal_places=1)
    # patch statuses: unpatched, in_progress, patched
    patchStatus = models.CharField(max_length=50, default='unpatched')
    affectedAssets = models.IntegerField(default=0)
    discoveredAt = models.DateTimeField()
    dueDate = models.DateTimeField()
    description = models.TextField(blank=True, default='')

    class Meta:
        ordering = ['id']
