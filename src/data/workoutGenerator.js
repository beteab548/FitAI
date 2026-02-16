import { EXERCISES } from './exercises';

/**
 * AI Workout Generator
 * Generates a personalized workout based on user preferences.
 */

const GOAL_CONFIGS = {
    'Build Muscle': { categories: ['strength'], setsMultiplier: 1.2, repsRange: [8, 12], restMultiplier: 1.2 },
    'Lose Weight': { categories: ['hiit', 'cardio', 'strength'], setsMultiplier: 1.0, repsRange: [12, 20], restMultiplier: 0.7 },
    'Stay Active': { categories: ['strength', 'cardio', 'yoga'], setsMultiplier: 0.8, repsRange: [10, 15], restMultiplier: 1.0 },
    'Increase Endurance': { categories: ['cardio', 'hiit'], setsMultiplier: 1.0, repsRange: [15, 25], restMultiplier: 0.6 },
    'Flexibility': { categories: ['yoga', 'stretch'], setsMultiplier: 1.0, repsRange: [1, 10], restMultiplier: 1.0 },
};

const DURATION_EXERCISE_COUNT = {
    15: 4,
    30: 6,
    45: 8,
    60: 10,
};

const DIFFICULTY_MAP = {
    Easy: ['Beginner'],
    Medium: ['Beginner', 'Intermediate'],
    Hard: ['Beginner', 'Intermediate', 'Advanced'],
};

function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

export function generateWorkout({ goal = 'Stay Active', duration = 30, difficulty = 'Medium', muscleGroups = [] }) {
    const config = GOAL_CONFIGS[goal] || GOAL_CONFIGS['Stay Active'];
    const allowedDifficulties = DIFFICULTY_MAP[difficulty] || DIFFICULTY_MAP['Medium'];
    const exerciseCount = DURATION_EXERCISE_COUNT[duration] || 6;

    // Filter exercises
    let pool = EXERCISES.filter(ex => {
        const matchCategory = config.categories.includes(ex.category);
        const matchDifficulty = allowedDifficulties.includes(ex.difficulty);
        const matchMuscle = muscleGroups.length === 0 || muscleGroups.includes(ex.muscle);
        return matchCategory && matchDifficulty && matchMuscle;
    });

    // Fallback: if pool is too small, relax category filter
    if (pool.length < exerciseCount) {
        pool = EXERCISES.filter(ex => {
            const matchDifficulty = allowedDifficulties.includes(ex.difficulty);
            const matchMuscle = muscleGroups.length === 0 || muscleGroups.includes(ex.muscle);
            return matchDifficulty && matchMuscle;
        });
    }

    // Fallback: if still too small, use all exercises
    if (pool.length < exerciseCount) {
        pool = [...EXERCISES];
    }

    // Shuffle and pick
    const selected = shuffle(pool).slice(0, exerciseCount);

    // Adjust sets/reps/rest based on goal config
    const workout = selected.map((exercise, index) => {
        const [minReps, maxReps] = config.repsRange;
        const adjustedReps = exercise.reps === 1
            ? 1 // Hold exercises stay as 1
            : Math.round(Math.min(maxReps, Math.max(minReps, exercise.reps)));
        const adjustedSets = Math.max(2, Math.round(exercise.sets * config.setsMultiplier));
        const adjustedRest = Math.round(exercise.rest * config.restMultiplier);

        return {
            ...exercise,
            order: index + 1,
            sets: adjustedSets,
            reps: adjustedReps,
            rest: adjustedRest,
            estimatedCalories: exercise.calories * adjustedSets,
        };
    });

    const totalCalories = workout.reduce((sum, ex) => sum + ex.estimatedCalories, 0);
    const totalDuration = duration;

    return {
        id: Date.now().toString(),
        name: `${goal} - ${difficulty} (${duration}min)`,
        goal,
        difficulty,
        duration: totalDuration,
        exercises: workout,
        totalCalories,
        createdAt: new Date().toISOString(),
    };
}

export const GOALS = Object.keys(GOAL_CONFIGS);
export const DURATIONS = Object.keys(DURATION_EXERCISE_COUNT).map(Number);
export const DIFFICULTIES = Object.keys(DIFFICULTY_MAP);
