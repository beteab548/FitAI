import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography } from '../../src/theme';
import { useApp } from '../../src/context/AppContext';
import GlassCard from '../../src/components/GlassCard';
import ProgressRing from '../../src/components/ProgressRing';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - 80;

const chartConfig = {
    backgroundGradientFrom: Colors.surface,
    backgroundGradientTo: Colors.surface,
    color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.6,
    useShadowColorFromDataset: false,
    labelColor: () => Colors.textMuted,
    propsForLabels: {
        fontSize: 11,
        fontWeight: '500',
    },
    propsForDots: {
        r: '5',
        strokeWidth: '2',
        stroke: Colors.primaryEnd,
    },
    decimalPlaces: 0,
};

function RecordCard({ icon, label, value, color }) {
    return (
        <View style={recordStyles.card}>
            <View style={[recordStyles.iconBg, { backgroundColor: color + '20' }]}>
                <Text style={{ fontSize: 20 }}>{icon}</Text>
            </View>
            <Text style={recordStyles.value}>{value}</Text>
            <Text style={recordStyles.label}>{label}</Text>
        </View>
    );
}

const recordStyles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: Colors.glassBg,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        padding: Spacing.md,
        alignItems: 'center',
    },
    iconBg: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    value: {
        fontSize: 20,
        fontWeight: '800',
        color: Colors.textPrimary,
        marginBottom: 2,
    },
    label: {
        ...Typography.caption,
        fontSize: 11,
        textAlign: 'center',
    },
});

function HeatmapCalendar({ activeDays }) {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const adjustedFirstDay = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;

    const dayNames = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const monthName = today.toLocaleString('default', { month: 'long' });

    const cells = [];
    for (let i = 0; i < adjustedFirstDay; i++) {
        cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        cells.push({
            day: d,
            active: activeDays.includes(dateStr),
            isToday: d === today.getDate(),
        });
    }

    return (
        <View>
            <Text style={heatStyles.month}>{monthName} {year}</Text>
            <View style={heatStyles.dayNames}>
                {dayNames.map((d, i) => (
                    <Text key={i} style={heatStyles.dayName}>{d}</Text>
                ))}
            </View>
            <View style={heatStyles.grid}>
                {cells.map((cell, i) => (
                    <View
                        key={i}
                        style={[
                            heatStyles.cell,
                            cell?.active && heatStyles.cellActive,
                            cell?.isToday && heatStyles.cellToday,
                            !cell && heatStyles.cellEmpty,
                        ]}
                    >
                        {cell && (
                            <Text style={[heatStyles.cellText, cell.active && heatStyles.cellTextActive]}>
                                {cell.day}
                            </Text>
                        )}
                    </View>
                ))}
            </View>
        </View>
    );
}

const heatStyles = StyleSheet.create({
    month: { ...Typography.h3, marginBottom: Spacing.md },
    dayNames: { flexDirection: 'row', marginBottom: 8 },
    dayName: {
        flex: 1,
        textAlign: 'center',
        ...Typography.caption,
        fontSize: 11,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    cell: {
        width: `${100 / 7}%`,
        aspectRatio: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
    },
    cellActive: {
        backgroundColor: Colors.successStart + '30',
    },
    cellToday: {
        borderWidth: 2,
        borderColor: Colors.primary,
    },
    cellEmpty: {},
    cellText: {
        fontSize: 12,
        color: Colors.textMuted,
        fontWeight: '500',
    },
    cellTextActive: {
        color: Colors.success,
        fontWeight: '700',
    },
});

export default function ProgressScreen() {
    const { state } = useApp();
    const [activeTab, setActiveTab] = useState('weekly');

    const weeklyWorkoutsData = {
        labels: state.weeklyData.labels,
        datasets: [{ data: state.weeklyData.workouts.map(v => v || 0.1) }],
    };

    const weeklyCaloriesData = {
        labels: state.weeklyData.labels,
        datasets: [{ data: state.weeklyData.calories.map(v => v || 0.1), color: () => Colors.warning }],
    };

    const totalWorkouts = state.personalRecords.totalWorkouts;
    const weeklyGoalProgress = Math.min(
        state.weeklyData.workouts.reduce((a, b) => a + b, 0) / Math.max(state.profile.weeklyGoal, 1),
        1
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Progress</Text>
                <Text style={styles.subtitle}>Track your fitness journey</Text>

                {/* Weekly Goal Ring */}
                <GlassCard style={styles.goalCard}>
                    <View style={styles.goalRow}>
                        <ProgressRing
                            progress={weeklyGoalProgress}
                            size={100}
                            strokeWidth={8}
                            color={Colors.success}
                            valueText={`${Math.round(weeklyGoalProgress * 100)}%`}
                            label="weekly goal"
                        />
                        <View style={styles.goalInfo}>
                            <Text style={styles.goalTitle}>Weekly Goal</Text>
                            <Text style={styles.goalMeta}>
                                {state.weeklyData.workouts.reduce((a, b) => a + b, 0)} / {state.profile.weeklyGoal} workouts
                            </Text>
                            <View style={styles.goalBadge}>
                                <Ionicons
                                    name={weeklyGoalProgress >= 1 ? 'trophy' : 'time'}
                                    size={14}
                                    color={weeklyGoalProgress >= 1 ? Colors.warning : Colors.textMuted}
                                />
                                <Text style={[styles.goalBadgeText, weeklyGoalProgress >= 1 && { color: Colors.warning }]}>
                                    {weeklyGoalProgress >= 1 ? 'Goal Reached! 🎉' : 'Keep going!'}
                                </Text>
                            </View>
                        </View>
                    </View>
                </GlassCard>

                {/* Tab Toggle */}
                <View style={styles.tabRow}>
                    <TouchableOpacity
                        onPress={() => setActiveTab('weekly')}
                        style={[styles.tab, activeTab === 'weekly' && styles.tabActive]}
                    >
                        <Text style={[styles.tabText, activeTab === 'weekly' && styles.tabTextActive]}>Weekly</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setActiveTab('monthly')}
                        style={[styles.tab, activeTab === 'monthly' && styles.tabActive]}
                    >
                        <Text style={[styles.tabText, activeTab === 'monthly' && styles.tabTextActive]}>Monthly</Text>
                    </TouchableOpacity>
                </View>

                {activeTab === 'weekly' ? (
                    <>
                        {/* Workouts Chart */}
                        <Text style={styles.sectionTitle}>Workouts This Week</Text>
                        <GlassCard noPadding style={styles.chartCard}>
                            <BarChart
                                data={weeklyWorkoutsData}
                                width={CHART_WIDTH}
                                height={180}
                                chartConfig={chartConfig}
                                style={styles.chart}
                                showBarTops={false}
                                fromZero
                                withInnerLines={false}
                            />
                        </GlassCard>

                        {/* Calories Chart */}
                        <Text style={styles.sectionTitle}>Calories Burned</Text>
                        <GlassCard noPadding style={styles.chartCard}>
                            <LineChart
                                data={weeklyCaloriesData}
                                width={CHART_WIDTH}
                                height={180}
                                chartConfig={{
                                    ...chartConfig,
                                    color: (opacity = 1) => `rgba(245, 158, 11, ${opacity})`,
                                }}
                                style={styles.chart}
                                bezier
                                withInnerLines={false}
                                fromZero
                            />
                        </GlassCard>
                    </>
                ) : (
                    <>
                        {/* Heatmap Calendar */}
                        <Text style={styles.sectionTitle}>Activity Calendar</Text>
                        <GlassCard>
                            <HeatmapCalendar activeDays={state.activeDays} />
                        </GlassCard>
                    </>
                )}

                {/* Personal Records */}
                <Text style={styles.sectionTitle}>Personal Records 🏆</Text>
                <View style={styles.recordsGrid}>
                    <RecordCard icon="🔥" label="Longest Streak" value={`${state.personalRecords.longestStreak}d`} color={Colors.warning} />
                    <RecordCard icon="💪" label="Total Workouts" value={totalWorkouts} color={Colors.primary} />
                </View>
                <View style={[styles.recordsGrid, { marginTop: Spacing.sm }]}>
                    <RecordCard icon="⚡" label="Total Calories" value={state.personalRecords.totalCalories} color="#EF4444" />
                    <RecordCard icon="⏱️" label="Total Minutes" value={state.personalRecords.totalMinutes} color={Colors.success} />
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    scrollContent: { padding: Spacing.xl, paddingTop: 60 },
    title: { ...Typography.hero },
    subtitle: { ...Typography.body, marginTop: 4, marginBottom: Spacing.xxl },
    goalCard: { marginBottom: Spacing.xxl },
    goalRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xl },
    goalInfo: { flex: 1 },
    goalTitle: { ...Typography.h3, marginBottom: 4 },
    goalMeta: { ...Typography.body, fontSize: 14 },
    goalBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
    goalBadgeText: { ...Typography.caption, fontSize: 13 },
    tabRow: {
        flexDirection: 'row',
        backgroundColor: Colors.surfaceLight,
        borderRadius: 12,
        padding: 4,
        marginBottom: Spacing.xxl,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 10,
    },
    tabActive: {
        backgroundColor: Colors.primary,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textMuted,
    },
    tabTextActive: {
        color: Colors.white,
    },
    sectionTitle: { ...Typography.h3, marginBottom: Spacing.md, marginTop: Spacing.lg },
    chartCard: {
        alignItems: 'center',
        paddingVertical: Spacing.md,
        overflow: 'hidden',
    },
    chart: {
        borderRadius: BorderRadius.lg,
    },
    recordsGrid: {
        flexDirection: 'row',
        gap: Spacing.sm,
    },
});
