import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Animated,
    Dimensions,
    Platform,
    Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Spacing, BorderRadius, Typography } from '../src/theme';
import { useApp } from '../src/context/AppContext';
import GlassCard from '../src/components/GlassCard';
import GradientButton from '../src/components/GradientButton';
import ProgressRing from '../src/components/ProgressRing';

const { width } = Dimensions.get('window');

function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export default function SessionScreen() {
    const router = useRouter();
    const { dispatch } = useApp();
    const params = useLocalSearchParams();

    const [workout, setWorkout] = useState(null);
    const [currentExIndex, setCurrentExIndex] = useState(0);
    const [currentSet, setCurrentSet] = useState(1);
    const [repsCompleted, setRepsCompleted] = useState(0);
    const [isResting, setIsResting] = useState(false);
    const [restTime, setRestTime] = useState(0);
    const [elapsed, setElapsed] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [showComplete, setShowComplete] = useState(false);

    const pulseAnim = useRef(new Animated.Value(1)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    // Parse workout from params
    useEffect(() => {
        if (params.workout) {
            try {
                const parsed = JSON.parse(params.workout);
                setWorkout(parsed);
            } catch (e) {
                console.log('Failed to parse workout', e);
            }
        }
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
        }).start();
    }, []);

    // Elapsed timer
    useEffect(() => {
        if (isPaused || showComplete) return;
        const timer = setInterval(() => {
            setElapsed(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [isPaused, showComplete]);

    // Rest timer countdown
    useEffect(() => {
        if (!isResting || isPaused) return;
        if (restTime <= 0) {
            setIsResting(false);
            return;
        }
        const timer = setInterval(() => {
            setRestTime(prev => {
                if (prev <= 1) {
                    setIsResting(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [isResting, restTime, isPaused]);

    // Pulse animation for rep counter
    const triggerPulse = useCallback(() => {
        Animated.sequence([
            Animated.timing(pulseAnim, { toValue: 1.2, duration: 100, useNativeDriver: true }),
            Animated.spring(pulseAnim, { toValue: 1, friction: 3, useNativeDriver: true }),
        ]).start();
    }, []);

    if (!workout) {
        return (
            <View style={styles.container}>
                <View style={styles.emptyState}>
                    <Text style={{ fontSize: 48 }}>🏋️</Text>
                    <Text style={styles.emptyTitle}>No Workout Selected</Text>
                    <Text style={styles.emptySubtitle}>Go to Workouts tab to generate one!</Text>
                    <GradientButton
                        title="Go to Workouts"
                        onPress={() => router.back()}
                        style={{ marginTop: Spacing.xl }}
                    />
                </View>
            </View>
        );
    }

    const currentExercise = workout.exercises[currentExIndex];
    const totalExercises = workout.exercises.length;
    const overallProgress = (currentExIndex + (currentSet - 1) / currentExercise.sets) / totalExercises;

    const handleRepTap = () => {
        if (isResting) return;
        triggerPulse();

        if (Platform.OS !== 'web') {
            try {
                const Haptics = require('expo-haptics');
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            } catch (e) { }
        }

        const nextReps = repsCompleted + 1;
        if (nextReps >= currentExercise.reps) {
            // Set completed
            if (currentSet >= currentExercise.sets) {
                // Exercise completed
                if (currentExIndex >= totalExercises - 1) {
                    // Workout complete!
                    handleWorkoutComplete();
                } else {
                    // Move to next exercise
                    setIsResting(true);
                    setRestTime(currentExercise.rest);
                    setTimeout(() => {
                        setCurrentExIndex(prev => prev + 1);
                        setCurrentSet(1);
                        setRepsCompleted(0);
                    }, currentExercise.rest * 1000);
                }
            } else {
                // Move to next set
                setIsResting(true);
                setRestTime(currentExercise.rest);
                setCurrentSet(prev => prev + 1);
                setRepsCompleted(0);
            }
        } else {
            setRepsCompleted(nextReps);
        }
    };

    const handleSkipRest = () => {
        setIsResting(false);
        setRestTime(0);
    };

    const handleSkipExercise = () => {
        if (currentExIndex >= totalExercises - 1) {
            handleWorkoutComplete();
        } else {
            setCurrentExIndex(prev => prev + 1);
            setCurrentSet(1);
            setRepsCompleted(0);
            setIsResting(false);
        }
    };

    const handleWorkoutComplete = () => {
        if (Platform.OS !== 'web') {
            try {
                const Haptics = require('expo-haptics');
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            } catch (e) { }
        }
        setShowComplete(true);
        dispatch({
            type: 'COMPLETE_WORKOUT',
            payload: { workout, duration: elapsed },
        });
    };

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
                {/* Top bar */}
                <View style={styles.topBar}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <Ionicons name="close" size={24} color={Colors.textPrimary} />
                    </TouchableOpacity>
                    <View style={styles.timerBadge}>
                        <Ionicons name="time" size={16} color={Colors.textSecondary} />
                        <Text style={styles.timerText}>{formatTime(elapsed)}</Text>
                    </View>
                    <TouchableOpacity onPress={() => setIsPaused(!isPaused)} style={styles.pauseBtn}>
                        <Ionicons name={isPaused ? 'play' : 'pause'} size={22} color={Colors.textPrimary} />
                    </TouchableOpacity>
                </View>

                {/* Progress bar */}
                <View style={styles.progressBar}>
                    <LinearGradient
                        colors={[Colors.primaryStart, Colors.primaryEnd]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[styles.progressFill, { width: `${overallProgress * 100}%` }]}
                    />
                </View>
                <Text style={styles.progressLabel}>
                    Exercise {currentExIndex + 1} of {totalExercises}
                </Text>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Exercise Display */}
                    <View style={styles.exerciseDisplay}>
                        <Text style={styles.exerciseIcon}>{currentExercise.icon}</Text>
                        <Text style={styles.exerciseName}>{currentExercise.name}</Text>
                        <Text style={styles.exerciseMuscle}>{currentExercise.muscle}</Text>
                    </View>

                    {isResting ? (
                        /* Rest Timer */
                        <View style={styles.restContainer}>
                            <ProgressRing
                                progress={1 - restTime / currentExercise.rest}
                                size={160}
                                strokeWidth={10}
                                color={Colors.secondary}
                                valueText={formatTime(restTime)}
                                label="REST"
                            />
                            <Text style={styles.restLabel}>Take a breather 😮‍💨</Text>
                            <GradientButton
                                title="Skip Rest"
                                onPress={handleSkipRest}
                                colors={[Colors.surfaceLight, Colors.surfaceBorder]}
                                size="medium"
                                style={{ marginTop: Spacing.xl }}
                            />
                        </View>
                    ) : (
                        /* Rep Counter */
                        <View style={styles.repContainer}>
                            <Text style={styles.setLabel}>Set {currentSet} of {currentExercise.sets}</Text>

                            <TouchableOpacity onPress={handleRepTap} activeOpacity={0.7}>
                                <Animated.View
                                    style={[
                                        styles.repCircle,
                                        { transform: [{ scale: pulseAnim }] },
                                    ]}
                                >
                                    <LinearGradient
                                        colors={[Colors.primaryStart, Colors.primaryEnd]}
                                        style={styles.repGradient}
                                    >
                                        <Text style={styles.repCount}>{repsCompleted}</Text>
                                        <Text style={styles.repTotal}>/ {currentExercise.reps}</Text>
                                        <Text style={styles.repHint}>TAP</Text>
                                    </LinearGradient>
                                </Animated.View>
                            </TouchableOpacity>

                            <Text style={styles.instructions}>{currentExercise.instructions}</Text>
                        </View>
                    )}

                    {/* Action Buttons */}
                    <View style={styles.actionRow}>
                        <TouchableOpacity onPress={handleSkipExercise} style={styles.skipBtn}>
                            <Ionicons name="play-skip-forward" size={20} color={Colors.textMuted} />
                            <Text style={styles.skipText}>Skip Exercise</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Upcoming Exercises */}
                    {currentExIndex < totalExercises - 1 && (
                        <View style={styles.upNext}>
                            <Text style={styles.upNextTitle}>Up Next</Text>
                            {workout.exercises.slice(currentExIndex + 1, currentExIndex + 3).map((ex, i) => (
                                <View key={i} style={styles.upNextItem}>
                                    <Text style={{ fontSize: 18 }}>{ex.icon}</Text>
                                    <Text style={styles.upNextName}>{ex.name}</Text>
                                    <Text style={styles.upNextSets}>{ex.sets}×{ex.reps}</Text>
                                </View>
                            ))}
                        </View>
                    )}
                </ScrollView>
            </Animated.View>

            {/* Completion Modal */}
            <Modal visible={showComplete} animationType="fade" transparent>
                <View style={completeStyles.overlay}>
                    <View style={completeStyles.card}>
                        <Text style={completeStyles.emoji}>🎉</Text>
                        <Text style={completeStyles.title}>Workout Complete!</Text>
                        <Text style={completeStyles.subtitle}>Amazing job! You crushed it!</Text>

                        <View style={completeStyles.statsRow}>
                            <View style={completeStyles.stat}>
                                <Text style={completeStyles.statValue}>{formatTime(elapsed)}</Text>
                                <Text style={completeStyles.statLabel}>Duration</Text>
                            </View>
                            <View style={completeStyles.divider} />
                            <View style={completeStyles.stat}>
                                <Text style={completeStyles.statValue}>{workout.totalCalories}</Text>
                                <Text style={completeStyles.statLabel}>Calories</Text>
                            </View>
                            <View style={completeStyles.divider} />
                            <View style={completeStyles.stat}>
                                <Text style={completeStyles.statValue}>{totalExercises}</Text>
                                <Text style={completeStyles.statLabel}>Exercises</Text>
                            </View>
                        </View>

                        <GradientButton
                            title="Done"
                            onPress={() => {
                                setShowComplete(false);
                                router.back();
                            }}
                            style={{ marginTop: Spacing.xxl }}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    content: { flex: 1 },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.xl,
        paddingTop: 56,
        paddingBottom: Spacing.md,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.surfaceLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    timerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: Colors.surfaceLight,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    timerText: {
        ...Typography.bodyBold,
        fontSize: 16,
        fontVariant: ['tabular-nums'],
    },
    pauseBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.surfaceLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressBar: {
        height: 4,
        backgroundColor: Colors.surfaceLight,
        marginHorizontal: Spacing.xl,
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 2,
    },
    progressLabel: {
        ...Typography.caption,
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 4,
    },
    scrollContent: {
        padding: Spacing.xl,
        alignItems: 'center',
    },
    exerciseDisplay: {
        alignItems: 'center',
        marginBottom: Spacing.xxl,
    },
    exerciseIcon: {
        fontSize: 56,
        marginBottom: Spacing.md,
    },
    exerciseName: {
        ...Typography.h1,
        textAlign: 'center',
    },
    exerciseMuscle: {
        ...Typography.caption,
        marginTop: 6,
        fontSize: 14,
    },
    restContainer: {
        alignItems: 'center',
        paddingVertical: Spacing.xxl,
    },
    restLabel: {
        ...Typography.h3,
        marginTop: Spacing.xl,
        color: Colors.textSecondary,
    },
    repContainer: {
        alignItems: 'center',
        paddingVertical: Spacing.lg,
    },
    setLabel: {
        ...Typography.label,
        marginBottom: Spacing.xl,
        fontSize: 13,
        letterSpacing: 2,
    },
    repCircle: {
        width: 160,
        height: 160,
        borderRadius: 80,
        overflow: 'hidden',
        marginBottom: Spacing.xl,
    },
    repGradient: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    repCount: {
        fontSize: 48,
        fontWeight: '900',
        color: Colors.white,
    },
    repTotal: {
        fontSize: 18,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.7)',
        marginTop: -4,
    },
    repHint: {
        fontSize: 11,
        fontWeight: '800',
        color: 'rgba(255,255,255,0.5)',
        letterSpacing: 3,
        marginTop: 6,
    },
    instructions: {
        ...Typography.body,
        textAlign: 'center',
        paddingHorizontal: Spacing.xl,
        lineHeight: 22,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: Spacing.xxl,
    },
    skipBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: Colors.surfaceLight,
    },
    skipText: {
        color: Colors.textMuted,
        fontSize: 13,
        fontWeight: '600',
    },
    upNext: {
        width: '100%',
        marginTop: Spacing.xxxl,
    },
    upNextTitle: {
        ...Typography.label,
        marginBottom: Spacing.md,
    },
    upNextItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.sm,
        gap: Spacing.md,
    },
    upNextName: {
        ...Typography.bodyBold,
        flex: 1,
        fontSize: 14,
    },
    upNextSets: {
        ...Typography.caption,
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: Spacing.xxl,
    },
    emptyTitle: {
        ...Typography.h2,
        marginTop: Spacing.lg,
    },
    emptySubtitle: {
        ...Typography.body,
        textAlign: 'center',
        marginTop: 8,
    },
});

const completeStyles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Spacing.xxl,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 28,
        padding: Spacing.xxxl,
        alignItems: 'center',
        width: '100%',
        maxWidth: 380,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
    },
    emoji: { fontSize: 64, marginBottom: Spacing.lg },
    title: { ...Typography.h1, textAlign: 'center' },
    subtitle: { ...Typography.body, textAlign: 'center', marginTop: 8 },
    statsRow: {
        flexDirection: 'row',
        marginTop: Spacing.xxl,
        width: '100%',
    },
    stat: { flex: 1, alignItems: 'center' },
    statValue: { fontSize: 22, fontWeight: '800', color: Colors.textPrimary },
    statLabel: { ...Typography.caption, marginTop: 4 },
    divider: {
        width: 1,
        backgroundColor: Colors.surfaceBorder,
    },
});
