"""Workout models for Apple Fitness OCR app."""

import uuid
from django.db import models


class Workout(models.Model):
    """Model representing an Apple Fitness workout extracted from a screenshot."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    workout_type = models.CharField(max_length=100)
    workout_date = models.CharField(max_length=50)
    duration = models.IntegerField(null=True, blank=True, help_text="Duration in seconds")
    active_calories = models.IntegerField(null=True, blank=True)
    total_calories = models.IntegerField(null=True, blank=True)
    distance = models.FloatField(null=True, blank=True)
    distance_unit = models.CharField(max_length=10, null=True, blank=True)
    avg_heart_rate = models.IntegerField(null=True, blank=True)
    avg_pace = models.CharField(max_length=20, null=True, blank=True)
    original_filename = models.CharField(max_length=255)
    stored_filename = models.CharField(max_length=255)
    file_path = models.CharField(max_length=500)
    raw_ocr_text = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.workout_type} - {self.workout_date}"
