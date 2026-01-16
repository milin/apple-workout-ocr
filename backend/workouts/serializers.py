"""Serializers for the workouts app."""

from rest_framework import serializers
from .models import Workout


class WorkoutSerializer(serializers.ModelSerializer):
    """Serializer for Workout model."""

    class Meta:
        model = Workout
        fields = [
            'id',
            'workout_type',
            'workout_date',
            'duration',
            'active_calories',
            'total_calories',
            'distance',
            'distance_unit',
            'avg_heart_rate',
            'avg_pace',
            'original_filename',
            'stored_filename',
            'file_path',
            'raw_ocr_text',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class WorkoutCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating a new workout."""

    class Meta:
        model = Workout
        fields = [
            'workout_type',
            'workout_date',
            'duration',
            'active_calories',
            'total_calories',
            'distance',
            'distance_unit',
            'avg_heart_rate',
            'avg_pace',
            'original_filename',
            'stored_filename',
            'file_path',
            'raw_ocr_text',
        ]


class WorkoutUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating a workout."""

    class Meta:
        model = Workout
        fields = [
            'workout_type',
            'workout_date',
            'duration',
            'active_calories',
            'total_calories',
            'distance',
            'distance_unit',
            'avg_heart_rate',
            'avg_pace',
        ]


class UploadResponseSerializer(serializers.Serializer):
    """Serializer for upload endpoint response."""

    workout_type = serializers.CharField(allow_null=True)
    workout_date = serializers.CharField(allow_null=True)
    duration = serializers.IntegerField(allow_null=True)
    active_calories = serializers.IntegerField(allow_null=True)
    total_calories = serializers.IntegerField(allow_null=True)
    distance = serializers.FloatField(allow_null=True)
    distance_unit = serializers.CharField(allow_null=True)
    avg_heart_rate = serializers.IntegerField(allow_null=True)
    avg_pace = serializers.CharField(allow_null=True)
    raw_ocr_text = serializers.CharField()
    original_filename = serializers.CharField()
    stored_filename = serializers.CharField()
    file_path = serializers.CharField()
    image_url = serializers.CharField()
