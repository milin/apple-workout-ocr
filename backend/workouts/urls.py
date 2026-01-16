"""URL configuration for the workouts app."""

from django.urls import path
from .views import UploadView, WorkoutListCreateView, WorkoutDetailView

urlpatterns = [
    path('upload', UploadView.as_view(), name='upload'),
    path('workouts', WorkoutListCreateView.as_view(), name='workout-list-create'),
    path('workouts/<uuid:id>', WorkoutDetailView.as_view(), name='workout-detail'),
]
