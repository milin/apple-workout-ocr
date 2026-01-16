import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { WorkoutUploader } from '../components/WorkoutUploader';
import { OCRPreview } from '../components/OCRPreview';
import {
  uploadScreenshot,
  createWorkout,
  type UploadResponse,
  type WorkoutCreateData,
} from '../api/workouts';

export function UploadPage() {
  const [ocrResult, setOcrResult] = useState<UploadResponse | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: uploadScreenshot,
    onSuccess: (data) => {
      setOcrResult(data);
      setUploadError(null);
    },
    onError: (error: Error) => {
      setUploadError(error.message);
      setOcrResult(null);
    },
  });

  const saveMutation = useMutation({
    mutationFn: createWorkout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workouts'] });
      navigate('/history');
    },
  });

  const handleUpload = (file: File) => {
    setUploadError(null);
    uploadMutation.mutate(file);
  };

  const handleSave = (data: WorkoutCreateData) => {
    saveMutation.mutate(data);
  };

  const handleCancel = () => {
    setOcrResult(null);
    setUploadError(null);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Upload Workout</h1>
        <p className="text-gray-600 mt-2">
          Upload an Apple Fitness workout screenshot to extract workout data.
        </p>
      </div>

      {uploadError && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {uploadError}
        </div>
      )}

      {saveMutation.isError && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          Failed to save workout: {(saveMutation.error as Error).message}
        </div>
      )}

      {ocrResult ? (
        <OCRPreview
          data={ocrResult}
          onSave={handleSave}
          onCancel={handleCancel}
          isSaving={saveMutation.isPending}
        />
      ) : (
        <WorkoutUploader
          onUpload={handleUpload}
          isUploading={uploadMutation.isPending}
        />
      )}
    </div>
  );
}
