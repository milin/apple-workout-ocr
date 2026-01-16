import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchWorkouts, deleteWorkout, type Workout } from '../api/workouts';
import { WorkoutCard } from './WorkoutCard';

interface WorkoutListProps {
  onSelectWorkout: (workout: Workout) => void;
}

export function WorkoutList({ onSelectWorkout }: WorkoutListProps) {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['workouts', page],
    queryFn: () => fetchWorkouts(page),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteWorkout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workouts'] });
    },
  });

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
        Error loading workouts: {(error as Error).message}
      </div>
    );
  }

  if (!data || data.results.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>No workouts yet.</p>
        <p className="text-sm mt-2">Upload a screenshot to get started!</p>
      </div>
    );
  }

  const totalPages = Math.ceil(data.count / 10);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.results.map((workout) => (
          <WorkoutCard
            key={workout.id}
            workout={workout}
            onClick={() => onSelectWorkout(workout)}
            onDelete={() => handleDelete(workout.id)}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-4 pt-4">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed
              hover:bg-gray-200 transition-colors"
          >
            Previous
          </button>
          <span className="text-gray-600">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed
              hover:bg-gray-200 transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
