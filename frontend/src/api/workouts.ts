/**
 * API client for workout-related operations.
 */

const API_BASE = '/api';

export interface Workout {
  id: string;
  workout_type: string;
  workout_date: string;
  duration: number | null;
  active_calories: number | null;
  total_calories: number | null;
  distance: number | null;
  distance_unit: string | null;
  avg_heart_rate: number | null;
  avg_pace: string | null;
  original_filename: string;
  stored_filename: string;
  file_path: string;
  raw_ocr_text: string | null;
  created_at: string;
}

export interface UploadResponse {
  workout_type: string | null;
  workout_date: string | null;
  duration: number | null;
  active_calories: number | null;
  total_calories: number | null;
  distance: number | null;
  distance_unit: string | null;
  avg_heart_rate: number | null;
  avg_pace: string | null;
  raw_ocr_text: string;
  original_filename: string;
  stored_filename: string;
  file_path: string;
  image_url: string;
}

export interface WorkoutCreateData {
  workout_type: string;
  workout_date: string;
  duration?: number | null;
  active_calories?: number | null;
  total_calories?: number | null;
  distance?: number | null;
  distance_unit?: string | null;
  avg_heart_rate?: number | null;
  avg_pace?: string | null;
  original_filename: string;
  stored_filename: string;
  file_path: string;
  raw_ocr_text?: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/**
 * Upload a screenshot for OCR processing.
 */
export async function uploadScreenshot(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Upload failed');
  }

  return response.json();
}

/**
 * Save a confirmed workout.
 */
export async function createWorkout(data: WorkoutCreateData): Promise<Workout> {
  const response = await fetch(`${API_BASE}/workouts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create workout');
  }

  return response.json();
}

/**
 * Fetch paginated list of workouts.
 */
export async function fetchWorkouts(page = 1): Promise<PaginatedResponse<Workout>> {
  const response = await fetch(`${API_BASE}/workouts?page=${page}`);

  if (!response.ok) {
    throw new Error('Failed to fetch workouts');
  }

  return response.json();
}

/**
 * Fetch a single workout by ID.
 */
export async function fetchWorkout(id: string): Promise<Workout> {
  const response = await fetch(`${API_BASE}/workouts/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch workout');
  }

  return response.json();
}

/**
 * Update a workout.
 */
export async function updateWorkout(
  id: string,
  data: Partial<WorkoutCreateData>
): Promise<Workout> {
  const response = await fetch(`${API_BASE}/workouts/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to update workout');
  }

  return response.json();
}

/**
 * Delete a workout.
 */
export async function deleteWorkout(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/workouts/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete workout');
  }
}
