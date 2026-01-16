import type { Workout } from '../api/workouts';

interface WorkoutCardProps {
  workout: Workout;
  onClick: () => void;
  onDelete: () => void;
}

export function WorkoutCard({ workout, onClick, onDelete }: WorkoutCardProps) {
  const formatDuration = (seconds: number | null) => {
    if (!seconds) return '--';
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this workout?')) {
      onDelete();
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md
        transition-shadow cursor-pointer"
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{workout.workout_type}</h3>
          <p className="text-sm text-gray-500">{workout.workout_date}</p>
        </div>
        <button
          onClick={handleDelete}
          className="text-gray-400 hover:text-red-500 transition-colors p-1"
          title="Delete workout"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs text-gray-500 uppercase">Duration</p>
          <p className="font-medium text-gray-800">{formatDuration(workout.duration)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase">Calories</p>
          <p className="font-medium text-gray-800">
            {workout.active_calories ?? '--'}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase">
            {workout.distance ? 'Distance' : 'HR'}
          </p>
          <p className="font-medium text-gray-800">
            {workout.distance
              ? `${workout.distance} ${workout.distance_unit || ''}`
              : workout.avg_heart_rate
              ? `${workout.avg_heart_rate} BPM`
              : '--'}
          </p>
        </div>
      </div>
    </div>
  );
}
