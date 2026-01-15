from rest_framework import serializers
from .models import Malumotlar  

class MalumotlarSerializer(serializers.ModelSerializer):
    class Meta:
        model = Malumotlar
        # {} o'rniga [] ishlating va 'id' ni qo'shib qo'ying
        fields = ['id', 'name', 'asfalt_miqdori', 'kompaniya_raqami','total_price', 'yaratilgan_sana']
        read_only_fields = ['yaratilgan_sana']
