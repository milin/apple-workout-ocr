"""Admin configuration for the workouts app."""

from django.contrib import admin
from .models import Workout


@admin.register(Workout)
class WorkoutAdmin(admin.ModelAdmin):
    """Admin configuration for Workout model."""

    list_display = ['workout_type', 'workout_date', 'duration', 'active_calories', 'created_at']
    list_filter = ['workout_type', 'created_at']
    search_fields = ['workout_type', 'workout_date']
    readonly_fields = ['id', 'created_at', 'raw_ocr_text']
