from django.db import models

class InboxMessage(models.Model):
    # type: consultation, contact
    type = models.CharField(max_length=50)
    label = models.CharField(max_length=255)
    name = models.CharField(max_length=255, default='Anonymous')
    email = models.CharField(max_length=255, blank=True, default='')
    phone = models.CharField(max_length=50, blank=True, default='')
    company = models.CharField(max_length=255, blank=True, default='')
    service = models.CharField(max_length=255, blank=True, default='')
    reason = models.CharField(max_length=255, blank=True, default='')
    subject = models.CharField(max_length=255, blank=True, default='')
    message = models.TextField(blank=True, default='')
    read = models.BooleanField(default=False)
    createdAt = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-createdAt']

    def __str__(self):
        return f"{self.type} - {self.name} - {self.email}"
