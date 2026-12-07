from django.db import models

class Notification(models.Model):
    fileName = models.CharField(max_length=255)
    userName = models.CharField(max_length=255)
    malwareName = models.CharField(max_length=255)
    # severity: High, Critical
    severity = models.CharField(max_length=50, default='Critical')
    isRead = models.BooleanField(default=False)
    createdAt = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-createdAt']

    def __str__(self):
        return f"{self.fileName} - {self.userName} - {self.malwareName}"
