// Full exercise library
export const MUSCLE_GROUPS = [
    'All', 'Chest', 'Back', 'Shoulders', 'Arms', 'Core', 'Legs', 'Cardio', 'Full Body',
];

export const CATEGORIES = [
    { id: 'strength', label: 'Strength', icon: 'fitness-center', color: '#6366F1' },
    { id: 'cardio', label: 'Cardio', icon: 'directions-run', color: '#EF4444' },
    { id: 'hiit', label: 'HIIT', icon: 'local-fire-department', color: '#F59E0B' },
    { id: 'yoga', label: 'Yoga', icon: 'self-improvement', color: '#10B981' },
    { id: 'stretch', label: 'Stretch', icon: 'accessibility-new', color: '#06B6D4' },
];

export const EXERCISES = [
    // Chest
    { id: 1, name: 'Push-Ups', muscle: 'Chest', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 15, rest: 60, calories: 8, icon: '💪', instructions: 'Keep body straight. Lower chest to floor, push back up.' },
    { id: 2, name: 'Diamond Push-Ups', muscle: 'Chest', category: 'strength', difficulty: 'Intermediate', equipment: 'None', sets: 3, reps: 12, rest: 60, calories: 9, icon: '💎', instructions: 'Hands together forming a diamond shape under chest.' },
    { id: 3, name: 'Dumbbell Bench Press', muscle: 'Chest', category: 'strength', difficulty: 'Intermediate', equipment: 'Dumbbells', sets: 4, reps: 10, rest: 90, calories: 12, icon: '🏋️', instructions: 'Lie on bench, press dumbbells up, lower slowly.' },
    { id: 4, name: 'Incline Push-Ups', muscle: 'Chest', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 15, rest: 60, calories: 7, icon: '📐', instructions: 'Hands on elevated surface, perform push-up.' },
    { id: 5, name: 'Chest Fly', muscle: 'Chest', category: 'strength', difficulty: 'Intermediate', equipment: 'Dumbbells', sets: 3, reps: 12, rest: 75, calories: 10, icon: '🦅', instructions: 'Arms wide, bring dumbbells together above chest.' },

    // Back
    { id: 6, name: 'Pull-Ups', muscle: 'Back', category: 'strength', difficulty: 'Intermediate', equipment: 'Pull-up Bar', sets: 3, reps: 8, rest: 90, calories: 10, icon: '🔝', instructions: 'Hang from bar, pull chin above bar, lower slowly.' },
    { id: 7, name: 'Dumbbell Rows', muscle: 'Back', category: 'strength', difficulty: 'Beginner', equipment: 'Dumbbells', sets: 3, reps: 12, rest: 75, calories: 9, icon: '🚣', instructions: 'Bend at waist, pull dumbbell to hip, squeeze back.' },
    { id: 8, name: 'Superman Hold', muscle: 'Back', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 10, rest: 60, calories: 6, icon: '🦸', instructions: 'Lie face down, lift arms and legs off ground, hold.' },
    { id: 9, name: 'Inverted Rows', muscle: 'Back', category: 'strength', difficulty: 'Intermediate', equipment: 'Bar', sets: 3, reps: 10, rest: 75, calories: 8, icon: '↕️', instructions: 'Hang under bar, pull chest to bar.' },

    // Shoulders
    { id: 10, name: 'Overhead Press', muscle: 'Shoulders', category: 'strength', difficulty: 'Intermediate', equipment: 'Dumbbells', sets: 3, reps: 10, rest: 75, calories: 10, icon: '⬆️', instructions: 'Press dumbbells overhead, lower to shoulders.' },
    { id: 11, name: 'Lateral Raises', muscle: 'Shoulders', category: 'strength', difficulty: 'Beginner', equipment: 'Dumbbells', sets: 3, reps: 15, rest: 60, calories: 7, icon: '🦋', instructions: 'Raise dumbbells out to sides to shoulder height.' },
    { id: 12, name: 'Pike Push-Ups', muscle: 'Shoulders', category: 'strength', difficulty: 'Intermediate', equipment: 'None', sets: 3, reps: 10, rest: 75, calories: 9, icon: '⛰️', instructions: 'Hips high, lower head toward ground, push up.' },
    { id: 13, name: 'Front Raises', muscle: 'Shoulders', category: 'strength', difficulty: 'Beginner', equipment: 'Dumbbells', sets: 3, reps: 12, rest: 60, calories: 7, icon: '🙌', instructions: 'Raise dumbbells in front to shoulder height.' },

    // Arms
    { id: 14, name: 'Bicep Curls', muscle: 'Arms', category: 'strength', difficulty: 'Beginner', equipment: 'Dumbbells', sets: 3, reps: 12, rest: 60, calories: 7, icon: '💪', instructions: 'Curl dumbbells to shoulders, squeeze at top.' },
    { id: 15, name: 'Tricep Dips', muscle: 'Arms', category: 'strength', difficulty: 'Beginner', equipment: 'Chair', sets: 3, reps: 12, rest: 60, calories: 8, icon: '🪑', instructions: 'Hands on chair edge, lower body, push back up.' },
    { id: 16, name: 'Hammer Curls', muscle: 'Arms', category: 'strength', difficulty: 'Beginner', equipment: 'Dumbbells', sets: 3, reps: 12, rest: 60, calories: 7, icon: '🔨', instructions: 'Curl with palms facing each other.' },
    { id: 17, name: 'Close-Grip Push-Ups', muscle: 'Arms', category: 'strength', difficulty: 'Intermediate', equipment: 'None', sets: 3, reps: 12, rest: 60, calories: 8, icon: '🤏', instructions: 'Push-ups with hands close together to target triceps.' },

    // Core
    { id: 18, name: 'Plank', muscle: 'Core', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 1, rest: 60, calories: 5, icon: '🧱', instructions: 'Hold body straight on forearms and toes for 45-60s.' },
    { id: 19, name: 'Russian Twists', muscle: 'Core', category: 'strength', difficulty: 'Intermediate', equipment: 'None', sets: 3, reps: 20, rest: 60, calories: 8, icon: '🌀', instructions: 'Seated, lean back, twist torso side to side.' },
    { id: 20, name: 'Bicycle Crunches', muscle: 'Core', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 20, rest: 60, calories: 7, icon: '🚲', instructions: 'Alternate elbow to opposite knee in cycling motion.' },
    { id: 21, name: 'Mountain Climbers', muscle: 'Core', category: 'cardio', difficulty: 'Intermediate', equipment: 'None', sets: 3, reps: 20, rest: 45, calories: 10, icon: '⛰️', instructions: 'In plank, drive knees to chest alternately, fast.' },
    { id: 22, name: 'Dead Bug', muscle: 'Core', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 12, rest: 60, calories: 5, icon: '🪲', instructions: 'On back, extend opposite arm and leg alternately.' },
    { id: 23, name: 'Leg Raises', muscle: 'Core', category: 'strength', difficulty: 'Intermediate', equipment: 'None', sets: 3, reps: 12, rest: 60, calories: 7, icon: '🦵', instructions: 'Lie flat, raise legs to 90 degrees, lower slowly.' },

    // Legs
    { id: 24, name: 'Squats', muscle: 'Legs', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 4, reps: 15, rest: 60, calories: 10, icon: '🏋️', instructions: 'Feet shoulder-width, sit back, drive through heels.' },
    { id: 25, name: 'Lunges', muscle: 'Legs', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 12, rest: 60, calories: 9, icon: '🚶', instructions: 'Step forward, lower back knee, push back up.' },
    { id: 26, name: 'Jump Squats', muscle: 'Legs', category: 'hiit', difficulty: 'Intermediate', equipment: 'None', sets: 3, reps: 12, rest: 75, calories: 12, icon: '🦘', instructions: 'Squat down, explode upward, land softly.' },
    { id: 27, name: 'Wall Sits', muscle: 'Legs', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 1, rest: 60, calories: 6, icon: '🧱', instructions: 'Back against wall, sit at 90 degrees, hold 30-45s.' },
    { id: 28, name: 'Calf Raises', muscle: 'Legs', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 20, rest: 45, calories: 5, icon: '🦶', instructions: 'Stand on edge, raise heels high, lower slowly.' },
    { id: 29, name: 'Glute Bridges', muscle: 'Legs', category: 'strength', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 15, rest: 60, calories: 7, icon: '🌉', instructions: 'Lie on back, push hips up, squeeze glutes at top.' },
    { id: 30, name: 'Bulgarian Split Squats', muscle: 'Legs', category: 'strength', difficulty: 'Advanced', equipment: 'Chair', sets: 3, reps: 10, rest: 90, calories: 11, icon: '🇧🇬', instructions: 'Rear foot on chair, squat on front leg.' },

    // Cardio
    { id: 31, name: 'High Knees', muscle: 'Cardio', category: 'cardio', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 30, rest: 30, calories: 12, icon: '🏃', instructions: 'Run in place, drive knees high and fast.' },
    { id: 32, name: 'Burpees', muscle: 'Full Body', category: 'hiit', difficulty: 'Advanced', equipment: 'None', sets: 3, reps: 10, rest: 60, calories: 15, icon: '🔥', instructions: 'Squat, jump back to plank, push-up, jump up.' },
    { id: 33, name: 'Jumping Jacks', muscle: 'Cardio', category: 'cardio', difficulty: 'Beginner', equipment: 'None', sets: 3, reps: 30, rest: 30, calories: 10, icon: '⭐', instructions: 'Jump feet out and arms up simultaneously.' },
    { id: 34, name: 'Box Jumps', muscle: 'Legs', category: 'hiit', difficulty: 'Intermediate', equipment: 'Box/Step', sets: 3, reps: 10, rest: 75, calories: 12, icon: '📦', instructions: 'Jump onto box, stand up fully, step down.' },
    { id: 35, name: 'Sprint Intervals', muscle: 'Cardio', category: 'hiit', difficulty: 'Advanced', equipment: 'None', sets: 5, reps: 1, rest: 60, calories: 18, icon: '⚡', instructions: 'Sprint 30 seconds, rest, repeat.' },

    // Yoga / Stretch
    { id: 36, name: 'Downward Dog', muscle: 'Full Body', category: 'yoga', difficulty: 'Beginner', equipment: 'None', sets: 1, reps: 1, rest: 0, calories: 3, icon: '🐕', instructions: 'Hands and feet on floor, hips high, hold 30s.' },
    { id: 37, name: 'Warrior II', muscle: 'Legs', category: 'yoga', difficulty: 'Beginner', equipment: 'None', sets: 1, reps: 1, rest: 0, calories: 3, icon: '⚔️', instructions: 'Wide stance, front knee bent, arms extended, hold 30s.' },
    { id: 38, name: 'Child\'s Pose', muscle: 'Full Body', category: 'yoga', difficulty: 'Beginner', equipment: 'None', sets: 1, reps: 1, rest: 0, calories: 2, icon: '🧒', instructions: 'Kneel, sit back on heels, arms forward, relax.' },
    { id: 39, name: 'Cat-Cow Stretch', muscle: 'Back', category: 'stretch', difficulty: 'Beginner', equipment: 'None', sets: 1, reps: 10, rest: 0, calories: 2, icon: '🐱', instructions: 'On all fours, alternate arching and rounding back.' },
    { id: 40, name: 'Hip Flexor Stretch', muscle: 'Legs', category: 'stretch', difficulty: 'Beginner', equipment: 'None', sets: 1, reps: 1, rest: 0, calories: 2, icon: '🧘', instructions: 'Lunge position, push hips forward, hold 30s each side.' },
];

export const DIFFICULTY_COLORS = {
    Beginner: '#10B981',
    Intermediate: '#F59E0B',
    Advanced: '#EF4444',
};
