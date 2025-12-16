from django.shortcuts import render
from rest_framework import generics, viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.conf import settings
import razorpay

from .models import Patient, Vital, DashboardContent, Doctor, Appointment, Payment
from .serializers import (
    PatientSerializer,
    VitalSerializer,
    DashboardContentSerializer,
    DoctorSerializer,
    AppointmentSerializer,
    PaymentSerializer,
)

razorpay_client = razorpay.Client(
    auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET)
)


class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer
    permission_classes = [IsAuthenticated]


class VitalViewSet(viewsets.ModelViewSet):
    queryset = Vital.objects.all()
    serializer_class = VitalSerializer
    permission_classes = [IsAuthenticated]


class DashboardContentView(generics.ListAPIView):
    queryset = DashboardContent.objects.all()
    serializer_class = DashboardContentSerializer
    permission_classes = [IsAuthenticated]


class DoctorViewSet(viewsets.ModelViewSet):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer
    permission_classes = [IsAuthenticated]


class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = super().get_queryset()
        doctor_id = self.request.query_params.get('doctor')
        if doctor_id:
            qs = qs.filter(doctor_id=doctor_id)
        return qs


class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]


class CreatePaymentOrderView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        data = request.data

        # convert and validate required fields
        try:
            amount_rupees = float(data.get('amount'))
            patient = int(data.get('patient'))
            doctor = int(data.get('doctor'))
        except (TypeError, ValueError):
            return Response(
                {'detail': 'amount, patient, doctor are required'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        service_name = data.get('service_name', '')
        discount_percent = int(data.get('discount_percent') or 0)
        payment_type = data.get('payment_type', 'Card')

        amount_paise = int(amount_rupees * 100)

        # create Razorpay order (test mode)
        order = razorpay_client.order.create(
            {
                'amount': amount_paise,
                'currency': 'INR',
                'payment_capture': 1,
            }
        )  # [web:331][web:368]

        # create Payment row linked to patient
        payment = Payment.objects.create(
            patient_id=patient,
            service_name=service_name,
            amount=amount_paise,
            discount_percent=discount_percent,
            payment_type=payment_type,
            razorpay_order_id=order['id'],
            status='Created',
        )

        return Response(
            {
                'razorpay_key': settings.RAZORPAY_KEY_ID,
                'order_id': order['id'],
                'amount': amount_paise,
                'currency': 'INR',
                'payment_id': payment.id,
            },
            status=status.HTTP_201_CREATED,
        )
