import { useState } from 'react';
import { WorkoutList } from '../components/WorkoutList';
import type { Workout } from '../api/workouts';

export function HistoryPage() {
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);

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

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Workout History</h1>
        <p className="text-gray-600 mt-2">View all your saved workouts.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <WorkoutList onSelectWorkout={setSelectedWorkout} />
        </div>

        <div>
          {selectedWorkout ? (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {selectedWorkout.workout_type}
                  </h2>
                  <p className="text-gray-500">{selectedWorkout.workout_date}</p>
                </div>
                <button
                  onClick={() => setSelectedWorkout(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">Duration</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {formatDuration(selectedWorkout.duration)}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">Active Calories</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {selectedWorkout.active_calories ?? '--'}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">Total Calories</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {selectedWorkout.total_calories ?? '--'}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">Avg Heart Rate</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {selectedWorkout.avg_heart_rate
                      ? `${selectedWorkout.avg_heart_rate} BPM`
                      : '--'}
                  </p>
                </div>
                {selectedWorkout.distance && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Distance</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {selectedWorkout.distance} {selectedWorkout.distance_unit}
                    </p>
                  </div>
                )}
                {selectedWorkout.avg_pace && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Avg Pace</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {selectedWorkout.avg_pace}
                    </p>
                  </div>
                )}
              </div>

              <div className="border rounded-lg overflow-hidden">
                <img
                  src={`/uploads/${selectedWorkout.stored_filename}`}
                  alt="Workout screenshot"
                  className="w-full h-auto"
                />
              </div>
            </div>
          ) : (
            <div className="bg-gray-100 rounded-lg p-12 text-center text-gray-500 sticky top-6">
              <p>Select a workout to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
