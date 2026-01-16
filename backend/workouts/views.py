"""API views for the workouts app."""

import os
import uuid
from django.conf import settings
from rest_framework import status, generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser

from .models import Workout
from .serializers import (
    WorkoutSerializer,
    WorkoutCreateSerializer,
    WorkoutUpdateSerializer,
    UploadResponseSerializer,
)
from .services import extract_text_from_image, parse_apple_fitness_text


class UploadView(APIView):
    """Handle screenshot uploads and OCR processing."""

    parser_classes = (MultiPartParser, FormParser)

    def post(self, request):
        """
        Upload a screenshot, run OCR, and return extracted data.

        Returns preview data for user to confirm before saving.
        """
        if 'file' not in request.FILES:
            return Response(
                {'error': 'No file provided'},
                status=status.HTTP_400_BAD_REQUEST
            )

        uploaded_file = request.FILES['file']

        # Validate file type
        allowed_types = ['image/png', 'image/jpeg', 'image/jpg', 'image/heic']
        if uploaded_file.content_type not in allowed_types:
            return Response(
                {'error': f'Invalid file type: {uploaded_file.content_type}'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Generate unique filename
        file_ext = os.path.splitext(uploaded_file.name)[1]
        stored_filename = f"{uuid.uuid4()}{file_ext}"

        # Ensure upload directory exists
        os.makedirs(settings.MEDIA_ROOT, exist_ok=True)

        # Save file temporarily
        file_path = os.path.join(settings.MEDIA_ROOT, stored_filename)
        with open(file_path, 'wb+') as destination:
            for chunk in uploaded_file.chunks():
                destination.write(chunk)

        try:
            # Run OCR
            raw_text = extract_text_from_image(file_path)

            # Parse workout data
            parsed_data = parse_apple_fitness_text(raw_text)

            # Prepare response
            response_data = {
                **parsed_data,
                'raw_ocr_text': raw_text,
                'original_filename': uploaded_file.name,
                'stored_filename': stored_filename,
                'file_path': file_path,
                'image_url': f"{settings.MEDIA_URL}{stored_filename}",
            }

            serializer = UploadResponseSerializer(data=response_data)
            serializer.is_valid(raise_exception=True)

            return Response(serializer.data, status=status.HTTP_200_OK)

        except Exception as e:
            # Clean up file on error
            if os.path.exists(file_path):
                os.remove(file_path)
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class WorkoutListCreateView(generics.ListCreateAPIView):
    """List all workouts or create a new workout."""

    queryset = Workout.objects.all()

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return WorkoutCreateSerializer
        return WorkoutSerializer

    def create(self, request, *args, **kwargs):
        """Create a new workout with the confirmed data."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        workout = serializer.save()

        # Return full workout data
        response_serializer = WorkoutSerializer(workout)
        return Response(response_serializer.data, status=status.HTTP_201_CREATED)


class WorkoutDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Retrieve, update, or delete a workout."""

    queryset = Workout.objects.all()
    lookup_field = 'id'

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return WorkoutUpdateSerializer
        return WorkoutSerializer

    def update(self, request, *args, **kwargs):
        """Update a workout."""
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)

        # Return full workout data
        response_serializer = WorkoutSerializer(instance)
        return Response(response_serializer.data)

    def destroy(self, request, *args, **kwargs):
        """Delete a workout and its associated file."""
        instance = self.get_object()

        # Delete the associated file
        if instance.file_path and os.path.exists(instance.file_path):
            try:
                os.remove(instance.file_path)
            except OSError:
                pass  # File already deleted or inaccessible

        self.perform_destroy(instance)
        return Response(status=status.HTTP_204_NO_CONTENT)
