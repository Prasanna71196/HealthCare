from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    VitalViewSet,
    PatientViewSet,
    DoctorViewSet,
    AppointmentViewSet,
    PaymentViewSet,
    DashboardContentView,
    CreatePaymentOrderView,
)

router = DefaultRouter()
router.register(r'vitals', VitalViewSet)
router.register(r'patients', PatientViewSet, basename='patient')
router.register(r'doctors', DoctorViewSet, basename='doctor')
router.register(r'appointments', AppointmentViewSet, basename='appointment')
router.register(r'payments', PaymentViewSet, basename='payment')

urlpatterns = [
    path('api/', include(router.urls)),
    path('api/dashboard-content/', DashboardContentView.as_view()),
    # move create-order OUTSIDE api/ so router can't interfere
    path('create-payment-order/', CreatePaymentOrderView.as_view()),
]
