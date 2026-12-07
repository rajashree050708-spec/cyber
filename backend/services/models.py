from django.db import models

class Service(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, default='')
    # statuses: active, inactive, deprecated
    status = models.CharField(max_length=50, default='active')
    price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    createdAt = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-createdAt']

    def __str__(self):
        return self.name
