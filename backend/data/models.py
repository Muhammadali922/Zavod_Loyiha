from django.db import models

class Malumotlar(models.Model):
    name = models.CharField(max_length=255)
    asfalt_miqdori = models.FloatField()
    kompaniya_raqami = models.CharField(max_length=9)
    total_price = models.BigIntegerField(default=0)
    yaratilgan_sana = models.DateTimeField(auto_now_add=True)


    def __str__(self):
        return self.name