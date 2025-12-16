from django.contrib import admin
from .models import Patient, Vital, DashboardContent, Doctor

@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ['user', 'date_of_birth']  # removed created_at


@admin.register(Vital)
class VitalAdmin(admin.ModelAdmin):
    list_display = ['patient', 'heart_rate', 'blood_pressure', 'timestamp']
    list_filter = ['timestamp']

@admin.register(DashboardContent)
class DashboardContentAdmin(admin.ModelAdmin):
    list_display = ['title']

@admin.register(Doctor)
class DoctorAdmin(admin.ModelAdmin):
    list_display = ['user', 'specialization', 'status']