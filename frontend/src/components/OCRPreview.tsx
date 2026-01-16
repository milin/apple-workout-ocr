import { useState } from 'react';
import type { UploadResponse, WorkoutCreateData } from '../api/workouts';

interface OCRPreviewProps {
  data: UploadResponse;
  onSave: (data: WorkoutCreateData) => void;
  onCancel: () => void;
  isSaving: boolean;
}

export function OCRPreview({ data, onSave, onCancel, isSaving }: OCRPreviewProps) {
  const [formData, setFormData] = useState({
    workout_type: data.workout_type || '',
    workout_date: data.workout_date || '',
    duration: data.duration?.toString() || '',
    active_calories: data.active_calories?.toString() || '',
    total_calories: data.total_calories?.toString() || '',
    distance: data.distance?.toString() || '',
    distance_unit: data.distance_unit || '',
    avg_heart_rate: data.avg_heart_rate?.toString() || '',
    avg_pace: data.avg_pace || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const workoutData: WorkoutCreateData = {
      workout_type: formData.workout_type,
      workout_date: formData.workout_date,
      duration: formData.duration ? parseInt(formData.duration, 10) : null,
      active_calories: formData.active_calories ? parseInt(formData.active_calories, 10) : null,
      total_calories: formData.total_calories ? parseInt(formData.total_calories, 10) : null,
      distance: formData.distance ? parseFloat(formData.distance) : null,
      distance_unit: formData.distance_unit || null,
      avg_heart_rate: formData.avg_heart_rate ? parseInt(formData.avg_heart_rate, 10) : null,
      avg_pace: formData.avg_pace || null,
      original_filename: data.original_filename,
      stored_filename: data.stored_filename,
      file_path: data.file_path,
      raw_ocr_text: data.raw_ocr_text,
    };

    onSave(workoutData);
  };

  const formatDuration = (seconds: string) => {
    const secs = parseInt(seconds, 10);
    if (isNaN(secs)) return '';
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Screenshot Preview */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-700">Screenshot</h3>
        <div className="border rounded-lg overflow-hidden bg-gray-100">
          <img
            src={data.image_url}
            alt="Uploaded screenshot"
            className="w-full h-auto"
          />
        </div>
        <div className="bg-gray-100 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-600 mb-2">Raw OCR Text</h4>
          <pre className="text-xs text-gray-500 whitespace-pre-wrap font-mono max-h-48 overflow-y-auto">
            {data.raw_ocr_text}
          </pre>
        </div>
      </div>

      {/* Editable Form */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-700">Extracted Data</h3>
        <p className="text-sm text-gray-500">
          Review and correct any OCR mistakes before saving.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Workout Type *
            </label>
            <input
              type="text"
              name="workout_type"
              value={formData.workout_type}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Outdoor Run, HIIT"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date *
            </label>
            <input
              type="text"
              name="workout_date"
              value={formData.workout_date}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Monday, Jan 15"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration (seconds)
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., 1845"
              />
              {formData.duration && (
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  ({formatDuration(formData.duration)})
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Active Calories
              </label>
              <input
                type="number"
                name="active_calories"
                value={formData.active_calories}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Calories
              </label>
              <input
                type="number"
                name="total_calories"
                value={formData.total_calories}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Distance
              </label>
              <input
                type="number"
                step="0.01"
                name="distance"
                value={formData.distance}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Distance Unit
              </label>
              <select
                name="distance_unit"
                value={formData.distance_unit}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select unit</option>
                <option value="KM">KM</option>
                <option value="MI">MI</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Avg Heart Rate (BPM)
            </label>
            <input
              type="number"
              name="avg_heart_rate"
              value={formData.avg_heart_rate}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Avg Pace
            </label>
            <input
              type="text"
              name="avg_pace"
              value={formData.avg_pace}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., 5'54/KM"
            />
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium
                hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSaving ? 'Saving...' : 'Save Workout'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              disabled={isSaving}
              className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg font-medium
                hover:bg-gray-300 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
