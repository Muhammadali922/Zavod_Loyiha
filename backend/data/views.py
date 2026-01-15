from rest_framework import generics
from .models import Malumotlar
from .serializers import MalumotlarSerializer

# Create
class MalumotlarCreate(generics.CreateAPIView):
    queryset = Malumotlar.objects.all()
    serializer_class = MalumotlarSerializer

# List
class MalumotlarList(generics.ListAPIView):
    queryset = Malumotlar.objects.all()
    serializer_class = MalumotlarSerializer

# Search (misol uchun name bo‘yicha)
class MalumotlarSearch(generics.ListAPIView):
    serializer_class = MalumotlarSerializer

    def get_queryset(self):
        query = self.request.query_params.get('q', '')
        return Malumotlar.objects.filter(name__icontains=query)

# Detail (GET)
class MalumotlarDetail(generics.RetrieveAPIView):
    queryset = Malumotlar.objects.all()
    serializer_class = MalumotlarSerializer
    lookup_field = 'pk'

# Update (PUT/PATCH)
class MalumotlarUpdate(generics.UpdateAPIView):
    queryset = Malumotlar.objects.all()
    serializer_class = MalumotlarSerializer
    lookup_field = 'pk'

# Delete
class MalumotlarDelete(generics.DestroyAPIView):
    queryset = Malumotlar.objects.all()
    serializer_class = MalumotlarSerializer
    lookup_field = 'pk'
