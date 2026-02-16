import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@fitai_state';

const initialState = {
    // User profile
    profile: {
        name: 'Athlete',
        fitnessLevel: 'Intermediate',
        weeklyGoal: 4,       // workouts per week
        weightGoal: null,
        streakTarget: 7,
    },

    // Workout history
    workoutHistory: [],

    // Current streak
    streak: 0,
    lastWorkoutDate: null,

    // Today's stats
    todayStats: {
        caloriesBurned: 0,
        workoutsCompleted: 0,
        activeMinutes: 0,
    },

    // Weekly data for charts
    weeklyData: {
        workouts: [0, 0, 0, 0, 0, 0, 0],
        calories: [0, 0, 0, 0, 0, 0, 0],
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },

    // Personal records
    personalRecords: {
        longestStreak: 0,
        totalWorkouts: 0,
        totalCalories: 0,
        totalMinutes: 0,
    },

    // Settings
    settings: {
        notifications: true,
        darkMode: true,
        units: 'metric',
    },

    // Active days this month (for heatmap)
    activeDays: [],
};

function reducer(state, action) {
    switch (action.type) {
        case 'LOAD_STATE':
            return { ...state, ...action.payload };

        case 'COMPLETE_WORKOUT': {
            const { workout, duration } = action.payload;
            const today = new Date().toISOString().split('T')[0];
            const dayIndex = new Date().getDay();
            const adjustedIndex = dayIndex === 0 ? 6 : dayIndex - 1; // Mon=0

            const newHistory = [
                {
                    ...workout,
                    completedAt: new Date().toISOString(),
                    actualDuration: duration,
                },
                ...state.workoutHistory,
            ];

            // Streak calculation
            const lastDate = state.lastWorkoutDate;
            const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
            let newStreak = state.streak;
            if (lastDate === today) {
                // Already worked out today
            } else if (lastDate === yesterday || !lastDate) {
                newStreak = state.streak + 1;
            } else {
                newStreak = 1;
            }

            const newWeeklyWorkouts = [...state.weeklyData.workouts];
            newWeeklyWorkouts[adjustedIndex] = (newWeeklyWorkouts[adjustedIndex] || 0) + 1;

            const newWeeklyCalories = [...state.weeklyData.calories];
            newWeeklyCalories[adjustedIndex] = (newWeeklyCalories[adjustedIndex] || 0) + (workout.totalCalories || 0);

            const newActiveDays = state.activeDays.includes(today)
                ? state.activeDays
                : [...state.activeDays, today];

            return {
                ...state,
                workoutHistory: newHistory,
                streak: newStreak,
                lastWorkoutDate: today,
                todayStats: {
                    caloriesBurned: state.todayStats.caloriesBurned + (workout.totalCalories || 0),
                    workoutsCompleted: state.todayStats.workoutsCompleted + 1,
                    activeMinutes: state.todayStats.activeMinutes + Math.round(duration / 60),
                },
                weeklyData: {
                    ...state.weeklyData,
                    workouts: newWeeklyWorkouts,
                    calories: newWeeklyCalories,
                },
                personalRecords: {
                    longestStreak: Math.max(state.personalRecords.longestStreak, newStreak),
                    totalWorkouts: state.personalRecords.totalWorkouts + 1,
                    totalCalories: state.personalRecords.totalCalories + (workout.totalCalories || 0),
                    totalMinutes: state.personalRecords.totalMinutes + Math.round(duration / 60),
                },
                activeDays: newActiveDays,
            };
        }

        case 'UPDATE_PROFILE':
            return { ...state, profile: { ...state.profile, ...action.payload } };

        case 'UPDATE_SETTINGS':
            return { ...state, settings: { ...state.settings, ...action.payload } };

        case 'RESET_TODAY':
            return {
                ...state,
                todayStats: { caloriesBurned: 0, workoutsCompleted: 0, activeMinutes: 0 },
            };

        default:
            return state;
    }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    // Load saved state on mount
    useEffect(() => {
        (async () => {
            try {
                const saved = await AsyncStorage.getItem(STORAGE_KEY);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    dispatch({ type: 'LOAD_STATE', payload: parsed });
                }
            } catch (e) {
                console.log('Failed to load state:', e);
            }
        })();
    }, []);

    // Save state on every change
    useEffect(() => {
        (async () => {
            try {
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            } catch (e) {
                console.log('Failed to save state:', e);
            }
        })();
    }, [state]);

    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
}
