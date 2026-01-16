import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

interface WorkoutUploaderProps {
  onUpload: (file: File) => void;
  isUploading: boolean;
}

export function WorkoutUploader({ onUpload, isUploading }: WorkoutUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onUpload(acceptedFiles[0]);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/heic': ['.heic'],
    },
    maxFiles: 1,
    disabled: isUploading,
  });

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-lg p-12 text-center cursor-pointer
        transition-colors duration-200
        ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
        ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input {...getInputProps()} />
      <div className="space-y-4">
        <div className="text-5xl">
          {isUploading ? '...' : isDragActive ? '+' : '^'}
        </div>
        {isUploading ? (
          <p className="text-gray-600">Processing screenshot...</p>
        ) : isDragActive ? (
          <p className="text-blue-600 font-medium">Drop the screenshot here</p>
        ) : (
          <>
            <p className="text-gray-600">
              Drag and drop an Apple Fitness screenshot here
            </p>
            <p className="text-gray-400 text-sm">or click to select a file</p>
            <p className="text-gray-400 text-xs">Supports PNG, JPEG, HEIC</p>
          </>
        )}
      </div>
    </div>
  );
}
