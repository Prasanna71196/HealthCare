from django.contrib.auth.models import User
from django.db import models



class Patient(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='patient')
    date_of_birth = models.DateField(null=True, blank=True)
    medical_history = models.TextField(blank=True)

    STATUS_CHOICES = [
        ('Active', 'Active'),
        ('Completed', 'Completed'),
        ('Cancelled', 'Cancelled'),
    ]
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Active',
    )

    # optional extra fields you already use in the form
    age = models.IntegerField(null=True, blank=True)
    phone = models.CharField(max_length=20, blank=True)
    gender = models.CharField(max_length=10, blank=True)
    address = models.TextField(blank=True)

    def __str__(self):
        return self.user.username


class Vital(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE)
    heart_rate = models.FloatField()
    blood_pressure = models.CharField(max_length=10)  # e.g., "120/80"
    temperature = models.FloatField()
    oxygen_level = models.FloatField()
    timestamp = models.DateTimeField(auto_now_add=True)

from django.db import models

class DashboardContent(models.Model):
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=255, blank=True)
    body = models.TextField(blank=True)
    image = models.ImageField(upload_to='dashboard/', blank=True, null=True)

    class Meta:
        verbose_name = "Dashboard Content"
        verbose_name_plural = "Dashboard Contents"

    def __str__(self):
        return self.title

class Doctor(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='doctor')
    specialization = models.CharField(max_length=100, blank=True)
    phone = models.CharField(max_length=20, blank=True)
    room_number = models.CharField(max_length=20, blank=True)

    STATUS_CHOICES = [
        ('Active', 'Active'),
        ('On Leave', 'On Leave'),
        ('Retired', 'Retired'),
    ]
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Active')

    def __str__(self):
        return self.user.username

class Appointment(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='appointments')
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='appointments')
    date = models.DateField()
    time = models.TimeField()
    reason = models.CharField(max_length=255, blank=True)

    STATUS_CHOICES = [
        ('Scheduled', 'Scheduled'),
        ('Completed', 'Completed'),
        ('Cancelled', 'Cancelled'),
    ]
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Scheduled')

    def __str__(self):
        return f'{self.patient} with {self.doctor} on {self.date}'
    
class Payment(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='payments')
    service_name = models.CharField(max_length=200)
    amount = models.IntegerField()  # in paise for Razorpay
    discount_percent = models.IntegerField(default=0)
    payment_type = models.CharField(max_length=20, blank=True)  # Card/Cash/etc.

    razorpay_order_id = models.CharField(
        max_length=100,
        unique=True,
        blank=True,
        null=True,   # make it optional for now
    )
    razorpay_payment_id = models.CharField(max_length=100, blank=True, null=True)
    razorpay_signature = models.CharField(max_length=255, blank=True, null=True)

    STATUS_CHOICES = [
        ('Created', 'Created'),
        ('Paid', 'Paid'),
        ('Failed', 'Failed'),
    ]
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Created')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.service_name} - {self.status}'