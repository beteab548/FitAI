import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../../src/theme';
import { useApp } from '../../src/context/AppContext';
import GlassCard from '../../src/components/GlassCard';
import StatCard from '../../src/components/StatCard';
import ProgressRing from '../../src/components/ProgressRing';
import GradientButton from '../../src/components/GradientButton';

const { width } = Dimensions.get('window');

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

function StreakDots({ streak, target = 7 }) {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return (
    <View style={streakStyles.container}>
      {days.map((day, i) => {
        const isActive = i < streak;
        return (
          <View key={i} style={streakStyles.dotWrapper}>
            <View
              style={[
                streakStyles.dot,
                isActive && streakStyles.dotActive,
              ]}
            >
              {isActive && (
                <Ionicons name="checkmark" size={12} color={Colors.white} />
              )}
            </View>
            <Text style={streakStyles.dayLabel}>{day}</Text>
          </View>
        );
      })}
    </View>
  );
}

const streakStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
  },
  dotWrapper: {
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surfaceLight,
    borderWidth: 2,
    borderColor: Colors.surfaceBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: {
    backgroundColor: Colors.success,
    borderColor: Colors.successEnd,
  },
  dayLabel: {
    ...Typography.caption,
    fontSize: 11,
  },
});

export default function HomeScreen() {
  const { state } = useApp();
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const weeklyProgress = state.todayStats.workoutsCompleted / Math.max(state.profile.weeklyGoal, 1);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View>
            <Text style={styles.greeting}>{getGreeting()} 👋</Text>
            <Text style={styles.name}>{state.profile.name}</Text>
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => router.push('/(tabs)/profile')}
          >
            <LinearGradient
              colors={[Colors.primaryStart, Colors.primaryEnd]}
              style={styles.profileGradient}
            >
              <Ionicons name="person" size={20} color={Colors.white} />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Hero Card */}
        <Animated.View
          style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
        >
          <GlassCard
            gradient
            gradientColors={['#4F46E5', '#7C3AED', '#9333EA']}
            style={styles.heroCard}
          >
            <View style={styles.heroContent}>
              <View style={styles.heroText}>
                <Text style={styles.heroTitle}>Ready to Crush It? 💪</Text>
                <Text style={styles.heroSubtitle}>
                  {state.streak > 0
                    ? `You're on a ${state.streak}-day streak! Keep going!`
                    : 'Start your fitness journey today!'}
                </Text>
                <GradientButton
                  title="Start Workout"
                  onPress={() => router.push('/(tabs)/workouts')}
                  colors={['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.1)']}
                  size="medium"
                  style={{ marginTop: Spacing.md, alignSelf: 'flex-start' }}
                  icon={<Ionicons name="flash" size={18} color={Colors.white} />}
                />
              </View>
              <ProgressRing
                progress={weeklyProgress}
                size={90}
                strokeWidth={7}
                color="#34D399"
                bgColor="rgba(255,255,255,0.15)"
                valueText={`${state.todayStats.workoutsCompleted}`}
                label="today"
              />
            </View>
          </GlassCard>
        </Animated.View>

        {/* Today's Stats */}
        <Text style={styles.sectionTitle}>Today's Activity</Text>
        <View style={styles.statsRow}>
          <StatCard
            label="Calories"
            value={state.todayStats.caloriesBurned}
            unit="kcal"
            icon="🔥"
            color={Colors.warning}
            delay={100}
          />
          <StatCard
            label="Workouts"
            value={state.todayStats.workoutsCompleted}
            icon="🏋️"
            color={Colors.primary}
            delay={200}
          />
          <StatCard
            label="Minutes"
            value={state.todayStats.activeMinutes}
            unit="min"
            icon="⏱️"
            color={Colors.success}
            delay={300}
          />
        </View>

        {/* Weekly Streak */}
        <Text style={styles.sectionTitle}>Weekly Streak</Text>
        <GlassCard>
          <View style={styles.streakHeader}>
            <View>
              <Text style={styles.streakCount}>{state.streak} Days 🔥</Text>
              <Text style={styles.streakSub}>
                {state.streak >= state.profile.streakTarget
                  ? 'Target reached! Amazing!'
                  : `${state.profile.streakTarget - state.streak} days to reach your goal`}
              </Text>
            </View>
          </View>
          <StreakDots streak={state.streak % 7 || (state.streak > 0 ? 7 : 0)} />
        </GlassCard>

        {/* Recent Workouts */}
        <Text style={styles.sectionTitle}>Recent Workouts</Text>
        {state.workoutHistory.length === 0 ? (
          <GlassCard>
            <View style={styles.emptyState}>
              <Text style={{ fontSize: 40 }}>🏃‍♂️</Text>
              <Text style={styles.emptyTitle}>No workouts yet</Text>
              <Text style={styles.emptySubtitle}>
                Complete your first workout to see it here!
              </Text>
            </View>
          </GlassCard>
        ) : (
          state.workoutHistory.slice(0, 3).map((workout, i) => (
            <GlassCard key={i} style={styles.recentCard}>
              <View style={styles.recentRow}>
                <View style={[styles.recentIcon, { backgroundColor: Colors.primaryStart + '20' }]}>
                  <Text style={{ fontSize: 22 }}>💪</Text>
                </View>
                <View style={styles.recentInfo}>
                  <Text style={styles.recentName}>{workout.name}</Text>
                  <Text style={styles.recentMeta}>
                    {workout.exercises?.length || 0} exercises • {workout.totalCalories || 0} kcal
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
              </View>
            </GlassCard>
          ))
        )}

        {/* Quick Tips */}
        <Text style={styles.sectionTitle}>Quick Tip 💡</Text>
        <GlassCard
          gradient
          gradientColors={[Colors.secondaryStart + 'CC', Colors.secondaryEnd + 'CC']}
        >
          <Text style={styles.tipText}>
            Consistency beats intensity! Just 20 minutes of exercise daily can improve
            your mood, energy levels, and overall fitness.
          </Text>
        </GlassCard>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.xl,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  greeting: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  name: {
    ...Typography.hero,
    marginTop: 4,
  },
  profileButton: {
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  profileGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    marginBottom: Spacing.xxl,
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroText: {
    flex: 1,
    marginRight: Spacing.lg,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.white,
    marginBottom: 6,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 20,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  streakHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  streakCount: {
    ...Typography.h2,
  },
  streakSub: {
    ...Typography.caption,
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  emptyTitle: {
    ...Typography.h3,
    marginTop: Spacing.md,
  },
  emptySubtitle: {
    ...Typography.body,
    textAlign: 'center',
    marginTop: 4,
  },
  recentCard: {
    marginBottom: Spacing.sm,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recentIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  recentInfo: {
    flex: 1,
  },
  recentName: {
    ...Typography.bodyBold,
    fontSize: 15,
  },
  recentMeta: {
    ...Typography.caption,
    marginTop: 3,
  },
  tipText: {
    fontSize: 14,
    color: Colors.white,
    lineHeight: 22,
    fontWeight: '500',
  },
});
