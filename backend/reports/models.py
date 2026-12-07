from django.db import models

class Report(models.Model):
    title = models.CharField(max_length=255)
    generatedBy = models.CharField(max_length=255)
    reportType = models.CharField(max_length=100)
    fileUrl = models.CharField(max_length=500, blank=True, default='')
    createdAt = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-createdAt']

    def __str__(self):
        return self.title
