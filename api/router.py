from rest_framework.routers import DefaultRouter
from .views import NiñoViewSet, ActividadViewSet

router = DefaultRouter()
router.register(r'ninos', NiñoViewSet)
router.register(r'actividades', ActividadViewSet)

urlpatterns = router.urls
