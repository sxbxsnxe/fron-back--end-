from rest_framework import viewsets
from .models import Niño, Actividad
from .serializers import NiñoSerializer, ActividadSerializer

class NiñoViewSet(viewsets.ModelViewSet):
    queryset = Niño.objects.all()
    serializer_class = NiñoSerializer

class ActividadViewSet(viewsets.ModelViewSet):
    queryset = Actividad.objects.all()
    serializer_class = ActividadSerializer
