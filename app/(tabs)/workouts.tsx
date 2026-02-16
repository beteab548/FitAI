import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    FlatList,
    Modal,
    Animated,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Spacing, BorderRadius, Typography } from '../../src/theme';
import { EXERCISES, CATEGORIES, DIFFICULTY_COLORS } from '../../src/data/exercises';
import { generateWorkout, GOALS, DURATIONS, DIFFICULTIES } from '../../src/data/workoutGenerator';
import GlassCard from '../../src/components/GlassCard';
import GradientButton from '../../src/components/GradientButton';

const { width } = Dimensions.get('window');

function CategoryChip({ item, selected, onPress }) {
    const isActive = selected === item.id;
    return (
        <TouchableOpacity onPress={() => onPress(item.id)} activeOpacity={0.7}>
            <View style={[chipStyles.chip, isActive && { backgroundColor: item.color + '30', borderColor: item.color }]}>
                <Text style={[chipStyles.label, isActive && { color: item.color }]}>{item.label}</Text>
            </View>
        </TouchableOpacity>
    );
}

const chipStyles = StyleSheet.create({
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: Colors.surfaceLight,
        borderWidth: 1.5,
        borderColor: Colors.surfaceBorder,
        marginRight: 10,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
});

function ExerciseCard({ exercise }) {
    return (
        <GlassCard style={exStyles.card}>
            <View style={exStyles.row}>
                <View style={[exStyles.iconBg, { backgroundColor: DIFFICULTY_COLORS[exercise.difficulty] + '20' }]}>
                    <Text style={{ fontSize: 24 }}>{exercise.icon}</Text>
                </View>
                <View style={exStyles.info}>
                    <Text style={exStyles.name}>{exercise.name}</Text>
                    <Text style={exStyles.meta}>{exercise.muscle} • {exercise.equipment}</Text>
                    <View style={exStyles.badges}>
                        <View style={[exStyles.badge, { backgroundColor: DIFFICULTY_COLORS[exercise.difficulty] + '20' }]}>
                            <Text style={[exStyles.badgeText, { color: DIFFICULTY_COLORS[exercise.difficulty] }]}>
                                {exercise.difficulty}
                            </Text>
                        </View>
                        <Text style={exStyles.setsReps}>{exercise.sets}×{exercise.reps}</Text>
                    </View>
                </View>
                <View style={exStyles.calBadge}>
                    <Text style={exStyles.calValue}>{exercise.calories * exercise.sets}</Text>
                    <Text style={exStyles.calLabel}>kcal</Text>
                </View>
            </View>
        </GlassCard>
    );
}

const exStyles = StyleSheet.create({
    card: { marginBottom: Spacing.sm },
    row: { flexDirection: 'row', alignItems: 'center' },
    iconBg: {
        width: 52,
        height: 52,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: Spacing.md,
    },
    info: { flex: 1 },
    name: { ...Typography.bodyBold, fontSize: 15, marginBottom: 3 },
    meta: { ...Typography.caption, fontSize: 12 },
    badges: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 8 },
    badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    badgeText: { fontSize: 11, fontWeight: '700' },
    setsReps: { ...Typography.caption, fontSize: 12 },
    calBadge: { alignItems: 'center' },
    calValue: { fontSize: 16, fontWeight: '800', color: Colors.warning },
    calLabel: { fontSize: 10, color: Colors.textMuted, fontWeight: '600' },
});

function OptionButton({ label, selected, onPress, color }) {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
            <View style={[optStyles.btn, selected && { backgroundColor: (color || Colors.primary) + '25', borderColor: color || Colors.primary }]}>
                <Text style={[optStyles.label, selected && { color: color || Colors.primary }]}>{label}</Text>
            </View>
        </TouchableOpacity>
    );
}

const optStyles = StyleSheet.create({
    btn: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: Colors.surfaceLight,
        borderWidth: 1.5,
        borderColor: Colors.surfaceBorder,
        marginRight: 8,
        marginBottom: 8,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
});

export default function WorkoutsScreen() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState('strength');
    const [showGenerator, setShowGenerator] = useState(false);
    const [generatedWorkout, setGeneratedWorkout] = useState(null);

    // AI Generator state
    const [aiGoal, setAiGoal] = useState(GOALS[0]);
    const [aiDuration, setAiDuration] = useState(30);
    const [aiDifficulty, setAiDifficulty] = useState('Medium');

    const filteredExercises = EXERCISES.filter(ex => ex.category === selectedCategory);

    const handleGenerate = () => {
        const workout = generateWorkout({
            goal: aiGoal,
            duration: aiDuration,
            difficulty: aiDifficulty,
        });
        setGeneratedWorkout(workout);
    };

    const handleStartWorkout = () => {
        if (generatedWorkout) {
            setShowGenerator(false);
            router.push({
                pathname: '/session',
                params: { workout: JSON.stringify(generatedWorkout) },
            });
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <Text style={styles.title}>Workouts</Text>
                <Text style={styles.subtitle}>Find exercises or generate an AI workout</Text>

                {/* AI Generate Button */}
                <GlassCard
                    gradient
                    gradientColors={['#6366F1', '#8B5CF6', '#A855F7']}
                    style={styles.aiCard}
                >
                    <TouchableOpacity
                        onPress={() => setShowGenerator(true)}
                        activeOpacity={0.85}
                        style={styles.aiCardInner}
                    >
                        <View>
                            <Text style={styles.aiTitle}>🤖 AI Workout Generator</Text>
                            <Text style={styles.aiSubtitle}>Get a personalized workout in seconds</Text>
                        </View>
                        <Ionicons name="sparkles" size={28} color="rgba(255,255,255,0.8)" />
                    </TouchableOpacity>
                </GlassCard>

                {/* Category chips */}
                <Text style={styles.sectionTitle}>Exercise Library</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.chipsScroll}
                >
                    {CATEGORIES.map(cat => (
                        <CategoryChip
                            key={cat.id}
                            item={cat}
                            selected={selectedCategory}
                            onPress={setSelectedCategory}
                        />
                    ))}
                </ScrollView>

                {/* Exercise List */}
                <Text style={styles.countLabel}>{filteredExercises.length} exercises</Text>
                {filteredExercises.map(ex => (
                    <ExerciseCard key={ex.id} exercise={ex} />
                ))}

                <View style={{ height: 40 }} />
            </ScrollView>

            {/* AI Generator Modal */}
            <Modal visible={showGenerator} animationType="slide" transparent>
                <View style={modalStyles.overlay}>
                    <View style={modalStyles.sheet}>
                        <View style={modalStyles.handle} />
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <Text style={modalStyles.title}>🤖 AI Workout Generator</Text>
                            <Text style={modalStyles.subtitle}>Customize your perfect workout</Text>

                            {/* Goal */}
                            <Text style={modalStyles.label}>GOAL</Text>
                            <View style={modalStyles.optionRow}>
                                {GOALS.map(g => (
                                    <OptionButton key={g} label={g} selected={aiGoal === g} onPress={() => setAiGoal(g)} color="#6366F1" />
                                ))}
                            </View>

                            {/* Duration */}
                            <Text style={modalStyles.label}>DURATION</Text>
                            <View style={modalStyles.optionRow}>
                                {DURATIONS.map(d => (
                                    <OptionButton key={d} label={`${d} min`} selected={aiDuration === d} onPress={() => setAiDuration(d)} color="#06B6D4" />
                                ))}
                            </View>

                            {/* Difficulty */}
                            <Text style={modalStyles.label}>DIFFICULTY</Text>
                            <View style={modalStyles.optionRow}>
                                {DIFFICULTIES.map(d => (
                                    <OptionButton
                                        key={d}
                                        label={d}
                                        selected={aiDifficulty === d}
                                        onPress={() => setAiDifficulty(d)}
                                        color={d === 'Easy' ? '#10B981' : d === 'Medium' ? '#F59E0B' : '#EF4444'}
                                    />
                                ))}
                            </View>

                            {/* Generate */}
                            <GradientButton
                                title="✨ Generate Workout"
                                onPress={handleGenerate}
                                style={{ marginTop: Spacing.lg }}
                            />

                            {/* Generated Preview */}
                            {generatedWorkout && (
                                <View style={modalStyles.preview}>
                                    <Text style={modalStyles.previewTitle}>{generatedWorkout.name}</Text>
                                    <Text style={modalStyles.previewMeta}>
                                        {generatedWorkout.exercises.length} exercises • ~{generatedWorkout.totalCalories} kcal
                                    </Text>

                                    {generatedWorkout.exercises.map((ex, i) => (
                                        <View key={i} style={modalStyles.previewItem}>
                                            <Text style={{ fontSize: 18 }}>{ex.icon}</Text>
                                            <View style={{ flex: 1, marginLeft: 12 }}>
                                                <Text style={modalStyles.previewName}>{ex.name}</Text>
                                                <Text style={modalStyles.previewSets}>{ex.sets} sets × {ex.reps} reps</Text>
                                            </View>
                                            <Text style={modalStyles.previewRest}>{ex.rest}s rest</Text>
                                        </View>
                                    ))}

                                    <GradientButton
                                        title="🚀 Start This Workout"
                                        onPress={handleStartWorkout}
                                        colors={[Colors.successStart, Colors.successEnd]}
                                        style={{ marginTop: Spacing.lg }}
                                    />
                                </View>
                            )}

                            {/* Close */}
                            <TouchableOpacity
                                onPress={() => { setShowGenerator(false); setGeneratedWorkout(null); }}
                                style={modalStyles.closeBtn}
                            >
                                <Text style={modalStyles.closeText}>Cancel</Text>
                            </TouchableOpacity>

                            <View style={{ height: 40 }} />
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    scrollContent: { padding: Spacing.xl, paddingTop: 60 },
    title: { ...Typography.hero },
    subtitle: { ...Typography.body, marginTop: 4, marginBottom: Spacing.xxl },
    aiCard: { marginBottom: Spacing.xxl },
    aiCardInner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    aiTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.white,
        marginBottom: 4,
    },
    aiSubtitle: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.75)',
    },
    sectionTitle: { ...Typography.h3, marginBottom: Spacing.md },
    chipsScroll: { marginBottom: Spacing.lg },
    countLabel: { ...Typography.caption, marginBottom: Spacing.md },
});

const modalStyles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: Colors.surface,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        padding: Spacing.xxl,
        paddingTop: Spacing.lg,
        maxHeight: '92%',
    },
    handle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: Colors.surfaceBorder,
        alignSelf: 'center',
        marginBottom: Spacing.xl,
    },
    title: { ...Typography.h2, marginBottom: 4 },
    subtitle: { ...Typography.body, marginBottom: Spacing.xxl },
    label: { ...Typography.label, marginBottom: Spacing.sm, marginTop: Spacing.lg },
    optionRow: { flexDirection: 'row', flexWrap: 'wrap' },
    preview: {
        marginTop: Spacing.xxl,
        padding: Spacing.lg,
        backgroundColor: Colors.surfaceLight,
        borderRadius: BorderRadius.lg,
    },
    previewTitle: { ...Typography.h3, marginBottom: 4 },
    previewMeta: { ...Typography.caption, marginBottom: Spacing.lg },
    previewItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceBorder,
    },
    previewName: { ...Typography.bodyBold, fontSize: 14 },
    previewSets: { ...Typography.caption, fontSize: 12, marginTop: 2 },
    previewRest: { ...Typography.caption, fontSize: 12, color: Colors.textMuted },
    closeBtn: {
        alignItems: 'center',
        paddingVertical: Spacing.lg,
        marginTop: Spacing.md,
    },
    closeText: { color: Colors.textMuted, fontSize: 15, fontWeight: '600' },
});
