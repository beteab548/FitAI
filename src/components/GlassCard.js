import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, Spacing, Shadows, Typography } from '../theme';

export default function GlassCard({ children, style, gradient = false, gradientColors, noPadding = false }) {
    if (gradient && gradientColors) {
        return (
            <LinearGradient
                colors={gradientColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.card, styles.gradientCard, !noPadding && styles.padding, style]}
            >
                {children}
            </LinearGradient>
        );
    }

    return (
        <View style={[styles.card, !noPadding && styles.padding, style]}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.glassBg,
        borderRadius: BorderRadius.xl,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        ...Shadows.card,
    },
    gradientCard: {
        borderWidth: 0,
    },
    padding: {
        padding: Spacing.xl,
    },
});
