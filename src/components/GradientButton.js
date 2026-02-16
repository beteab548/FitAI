import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, Spacing, Typography } from '../theme';

export default function GradientButton({
    title,
    onPress,
    colors = [Colors.primaryStart, Colors.primaryEnd],
    style,
    textStyle,
    loading = false,
    disabled = false,
    size = 'large',
    icon,
}) {
    const sizeStyles = {
        small: { paddingVertical: Spacing.sm, paddingHorizontal: Spacing.lg },
        medium: { paddingVertical: Spacing.md, paddingHorizontal: Spacing.xl },
        large: { paddingVertical: Spacing.lg, paddingHorizontal: Spacing.xxl },
    };

    const handlePress = () => {
        if (!disabled && !loading && onPress) {
            if (Platform.OS !== 'web') {
                try {
                    const Haptics = require('expo-haptics');
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                } catch (e) { }
            }
            onPress();
        }
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            activeOpacity={0.8}
            disabled={disabled || loading}
            style={[styles.container, style]}
        >
            <LinearGradient
                colors={disabled ? [Colors.surfaceLight, Colors.surfaceBorder] : colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.gradient, sizeStyles[size]]}
            >
                {loading ? (
                    <ActivityIndicator color={Colors.white} />
                ) : (
                    <>
                        {icon}
                        <Text style={[styles.text, size === 'small' && styles.textSmall, textStyle]}>
                            {title}
                        </Text>
                    </>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
    },
    gradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: BorderRadius.lg,
        gap: Spacing.sm,
    },
    text: {
        ...Typography.bodyBold,
        color: Colors.white,
        fontSize: 16,
        fontWeight: '700',
    },
    textSmall: {
        fontSize: 14,
    },
});
