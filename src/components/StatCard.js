import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';

export default function StatCard({ label, value, unit, icon, color = Colors.primary, delay = 0 }) {
    const animValue = useRef(new Animated.Value(0)).current;
    const scaleValue = useRef(new Animated.Value(0.8)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(animValue, {
                toValue: 1,
                duration: 600,
                delay,
                useNativeDriver: true,
            }),
            Animated.spring(scaleValue, {
                toValue: 1,
                friction: 6,
                tension: 40,
                delay,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    opacity: animValue,
                    transform: [{ scale: scaleValue }],
                },
            ]}
        >
            <View style={[styles.iconBg, { backgroundColor: color + '20' }]}>
                <Text style={styles.icon}>{icon}</Text>
            </View>
            <Text style={styles.value}>
                {value}
                {unit && <Text style={styles.unit}> {unit}</Text>}
            </Text>
            <Text style={styles.label}>{label}</Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.glassBg,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        padding: Spacing.lg,
        alignItems: 'center',
        minWidth: 100,
    },
    iconBg: {
        width: 40,
        height: 40,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing.sm,
    },
    icon: {
        fontSize: 20,
    },
    value: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.textPrimary,
        marginBottom: 2,
    },
    unit: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.textMuted,
    },
    label: {
        ...Typography.caption,
        textAlign: 'center',
    },
});
