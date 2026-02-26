```javascript
import React, { useState, useEffect } from 'react';
import './FitnessTrackingModule.css';

const FitnessTrackingModule = ({ 
  initialWorkouts = [], 
  onWorkoutAdd,
  onWorkoutDelete 
}) => {
  const [workouts, setWorkouts] = useState(initialWorkouts);
  const [currentWorkout, setCurrentWorkout] = useState({
    type: '',
    duration: 0,
    intensity: 'medium',
    date: new Date().toISOString()
  });

  const addWorkout = () => {
    const newWorkout = {
      ...currentWorkout,
      id: Date.now()
    };
    
    const updatedWorkouts = [...workouts, newWorkout];
    setWorkouts(updatedWorkouts);
    
    if (onWorkoutAdd) {
      onWorkoutAdd(newWorkout);
    }
  };

  const deleteWorkout = (workoutId) => {
    const filteredWorkouts = workouts.filter(w => w.id !== workoutId);
    setWorkouts(filteredWorkouts);
    
    if (onWorkoutDelete) {
      onWorkoutDelete(workoutId);
    }
  };

  const calculateTotalWorkoutTime = () => {
    return workouts.reduce((total, workout) => total + workout.duration, 0);
  };

  return (
    <div className="fitness-tracking-module">
      <h2>Fitness Tracking</h2>
      
      <div className="workout-input">
        <select 
          value={currentWorkout.type}
          onChange={(e) => setCurrentWorkout({...currentWorkout, type: e.target.value})}
        >
          <option value="">Select Workout Type</option>
          <option value="running">Running</option>
          <option value="cycling">Cycling</option>
          <option value="strength">Strength Training</option>
        </select>
        
        <input 
          type="number" 
          placeholder="Duration (minutes)"
          value={currentWorkout.duration}
          onChange={(e) => setCurrentWorkout({...currentWorkout, duration: Number(e.target.value)})}
        />
        
        <select
          value={currentWorkout.intensity}
          onChange={(e) => setCurrentWorkout({...currentWorkout, intensity: e.target.value})}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        
        <button onClick={addWorkout}>Add Workout</button>
      </div>

      <div className="workout-summary">
        <h3>Total Workout Time: {calculateTotalWorkoutTime()} minutes</h3>
      </div>

      <div className="workout-list">
        {workouts.map(workout => (
          <div key={workout.id} className="workout-item">
            <span>{workout.type} - {workout.duration} mins ({workout.intensity})</span>
            <button onClick={() => deleteWorkout(workout.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FitnessTrackingModule;
```