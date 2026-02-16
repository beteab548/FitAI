import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Switch,
    TextInput,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography } from '../../src/theme';
import { useApp } from '../../src/context/AppContext';
import GlassCard from '../../src/components/GlassCard';
import ProgressRing from '../../src/components/ProgressRing';

function SettingRow({ icon, label, children, color = Colors.primary }) {
    return (
        <View style={settingStyles.row}>
            <View style={[settingStyles.iconBg, { backgroundColor: color + '20' }]}>
                <Ionicons name={icon} size={18} color={color} />
            </View>
            <Text style={settingStyles.label}>{label}</Text>
            <View style={settingStyles.right}>{children}</View>
        </View>
    );
}

const settingStyles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceBorder + '50',
    },
    iconBg: {
        width: 34,
        height: 34,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: Spacing.md,
    },
    label: {
        flex: 1,
        ...Typography.bodyBold,
        fontSize: 15,
    },
    right: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});

function GoalCard({ icon, label, value, target, color, unit = '' }) {
    const progress = target ? Math.min(value / target, 1) : 0;
    return (
        <GlassCard style={goalStyles.card}>
            <View style={goalStyles.row}>
                <ProgressRing
                    progress={progress}
                    size={56}
                    strokeWidth={5}
                    color={color}
                    valueText={`${value}`}
                />
                <View style={goalStyles.info}>
                    <Text style={goalStyles.label}>{label}</Text>
                    <Text style={goalStyles.meta}>
                        {value}{unit} / {target}{unit}
                    </Text>
                </View>
                <Text style={{ fontSize: 24 }}>{icon}</Text>
            </View>
        </GlassCard>
    );
}

const goalStyles = StyleSheet.create({
    card: { marginBottom: Spacing.sm },
    row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
    info: { flex: 1 },
    label: { ...Typography.bodyBold, fontSize: 15, marginBottom: 2 },
    meta: { ...Typography.caption, fontSize: 12 },
});

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export default function ProfileScreen() {
    const { state, dispatch } = useApp();
    const [editingName, setEditingName] = useState(false);
    const [nameInput, setNameInput] = useState(state.profile.name);

    const handleSaveName = () => {
        dispatch({ type: 'UPDATE_PROFILE', payload: { name: nameInput.trim() || 'Athlete' } });
        setEditingName(false);
    };

    const handleLevelChange = () => {
        const currentIndex = LEVELS.indexOf(state.profile.fitnessLevel);
        const nextIndex = (currentIndex + 1) % LEVELS.length;
        dispatch({ type: 'UPDATE_PROFILE', payload: { fitnessLevel: LEVELS[nextIndex] } });
    };

    const handleWeeklyGoalChange = (delta) => {
        const newGoal = Math.max(1, Math.min(7, state.profile.weeklyGoal + delta));
        dispatch({ type: 'UPDATE_PROFILE', payload: { weeklyGoal: newGoal } });
    };

    const levelColors = {
        Beginner: Colors.success,
        Intermediate: Colors.warning,
        Advanced: Colors.danger,
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Profile</Text>

                {/* Avatar Section */}
                <View style={styles.avatarSection}>
                    <LinearGradient
                        colors={[Colors.primaryStart, Colors.primaryEnd]}
                        style={styles.avatar}
                    >
                        <Text style={styles.avatarText}>
                            {state.profile.name.charAt(0).toUpperCase()}
                        </Text>
                    </LinearGradient>

                    {editingName ? (
                        <View style={styles.nameEditRow}>
                            <TextInput
                                value={nameInput}
                                onChangeText={setNameInput}
                                style={styles.nameInput}
                                autoFocus
                                onSubmitEditing={handleSaveName}
                                placeholderTextColor={Colors.textMuted}
                            />
                            <TouchableOpacity onPress={handleSaveName}>
                                <Ionicons name="checkmark-circle" size={28} color={Colors.success} />
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <TouchableOpacity onPress={() => setEditingName(true)} style={styles.nameRow}>
                            <Text style={styles.profileName}>{state.profile.name}</Text>
                            <Ionicons name="pencil" size={16} color={Colors.textMuted} />
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity onPress={handleLevelChange}>
                        <View style={[styles.levelBadge, { backgroundColor: levelColors[state.profile.fitnessLevel] + '20' }]}>
                            <Text style={[styles.levelText, { color: levelColors[state.profile.fitnessLevel] }]}>
                                {state.profile.fitnessLevel}
                            </Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Goals */}
                <Text style={styles.sectionTitle}>Goals</Text>
                <GoalCard
                    icon="🏋️"
                    label="Weekly Workouts"
                    value={state.weeklyData.workouts.reduce((a, b) => a + b, 0)}
                    target={state.profile.weeklyGoal}
                    color={Colors.primary}
                />
                <GoalCard
                    icon="🔥"
                    label="Daily Streak"
                    value={state.streak}
                    target={state.profile.streakTarget}
                    color={Colors.warning}
                    unit="d"
                />
                <GoalCard
                    icon="⚡"
                    label="Total Workouts"
                    value={state.personalRecords.totalWorkouts}
                    target={100}
                    color={Colors.success}
                />

                {/* Weekly Goal Adjuster */}
                <Text style={styles.sectionTitle}>Adjust Weekly Goal</Text>
                <GlassCard>
                    <View style={styles.adjusterRow}>
                        <TouchableOpacity onPress={() => handleWeeklyGoalChange(-1)} style={styles.adjusterBtn}>
                            <Ionicons name="remove-circle" size={32} color={Colors.textMuted} />
                        </TouchableOpacity>
                        <View style={styles.adjusterValue}>
                            <Text style={styles.adjusterNum}>{state.profile.weeklyGoal}</Text>
                            <Text style={styles.adjusterLabel}>workouts / week</Text>
                        </View>
                        <TouchableOpacity onPress={() => handleWeeklyGoalChange(1)} style={styles.adjusterBtn}>
                            <Ionicons name="add-circle" size={32} color={Colors.primary} />
                        </TouchableOpacity>
                    </View>
                </GlassCard>

                {/* Settings */}
                <Text style={styles.sectionTitle}>Settings</Text>
                <GlassCard>
                    <SettingRow icon="notifications" label="Notifications" color="#F59E0B">
                        <Switch
                            value={state.settings.notifications}
                            onValueChange={(val) => dispatch({ type: 'UPDATE_SETTINGS', payload: { notifications: val } })}
                            trackColor={{ false: Colors.surfaceBorder, true: Colors.primary + '80' }}
                            thumbColor={state.settings.notifications ? Colors.primary : Colors.textMuted}
                        />
                    </SettingRow>
                    <SettingRow icon="moon" label="Dark Mode" color="#8B5CF6">
                        <Switch
                            value={state.settings.darkMode}
                            onValueChange={(val) => dispatch({ type: 'UPDATE_SETTINGS', payload: { darkMode: val } })}
                            trackColor={{ false: Colors.surfaceBorder, true: Colors.primary + '80' }}
                            thumbColor={state.settings.darkMode ? Colors.primary : Colors.textMuted}
                        />
                    </SettingRow>
                    <SettingRow icon="scale" label="Units" color="#06B6D4">
                        <TouchableOpacity
                            onPress={() => {
                                const next = state.settings.units === 'metric' ? 'imperial' : 'metric';
                                dispatch({ type: 'UPDATE_SETTINGS', payload: { units: next } });
                            }}
                        >
                            <View style={styles.unitToggle}>
                                <Text style={styles.unitText}>
                                    {state.settings.units === 'metric' ? 'Metric' : 'Imperial'}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </SettingRow>
                </GlassCard>

                {/* App Info */}
                <GlassCard style={{ marginTop: Spacing.xxl }}>
                    <View style={styles.appInfo}>
                        <Text style={{ fontSize: 28 }}>🏋️‍♂️</Text>
                        <Text style={styles.appName}>FitAI</Text>
                        <Text style={styles.appVersion}>Version 1.0.0</Text>
                        <Text style={styles.appMotto}>Your AI-Powered Fitness Companion</Text>
                    </View>
                </GlassCard>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    scrollContent: { padding: Spacing.xl, paddingTop: 60 },
    title: { ...Typography.hero, marginBottom: Spacing.xxl },
    avatarSection: { alignItems: 'center', marginBottom: Spacing.xxxl },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing.md,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: '800',
        color: Colors.white,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    profileName: {
        ...Typography.h2,
    },
    nameEditRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    nameInput: {
        backgroundColor: Colors.surfaceLight,
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 10,
        color: Colors.textPrimary,
        fontSize: 18,
        fontWeight: '600',
        minWidth: 150,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    levelBadge: {
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
        marginTop: 10,
    },
    levelText: {
        fontSize: 13,
        fontWeight: '700',
    },
    sectionTitle: { ...Typography.h3, marginBottom: Spacing.md, marginTop: Spacing.lg },
    adjusterRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Spacing.xxl,
    },
    adjusterBtn: { padding: 4 },
    adjusterValue: { alignItems: 'center' },
    adjusterNum: { fontSize: 36, fontWeight: '800', color: Colors.textPrimary },
    adjusterLabel: { ...Typography.caption, marginTop: 4 },
    unitToggle: {
        backgroundColor: Colors.surfaceLight,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    unitText: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600' },
    appInfo: { alignItems: 'center', paddingVertical: Spacing.md },
    appName: { ...Typography.h2, marginTop: Spacing.sm },
    appVersion: { ...Typography.caption, marginTop: 4 },
    appMotto: { ...Typography.body, marginTop: 4, fontStyle: 'italic' },
});
