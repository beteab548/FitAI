// FitAI Design System
export const Colors = {
    // Core
    background: '#0A0E1A',
    surface: '#111827',
    surfaceLight: '#1F2937',
    surfaceBorder: '#374151',

    // Primary accent gradient
    primaryStart: '#6366F1',   // Indigo
    primaryEnd: '#8B5CF6',     // Violet
    primary: '#7C3AED',

    // Secondary accent gradient
    secondaryStart: '#06B6D4', // Cyan
    secondaryEnd: '#3B82F6',   // Blue
    secondary: '#0EA5E9',

    // Success / Energy
    successStart: '#10B981',
    successEnd: '#34D399',
    success: '#10B981',

    // Warning / Fire
    warningStart: '#F59E0B',
    warningEnd: '#FB923C',
    warning: '#F59E0B',

    // Danger
    danger: '#EF4444',

    // Text
    textPrimary: '#F9FAFB',
    textSecondary: '#9CA3AF',
    textMuted: '#6B7280',

    // Misc
    white: '#FFFFFF',
    black: '#000000',
    overlay: 'rgba(0, 0, 0, 0.5)',
    glassBg: 'rgba(17, 24, 39, 0.7)',
    glassBorder: 'rgba(255, 255, 255, 0.08)',
};

export const Spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    huge: 48,
};

export const BorderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    full: 9999,
};

export const Typography = {
    hero: {
        fontSize: 32,
        fontWeight: '800',
        color: Colors.textPrimary,
        letterSpacing: -0.5,
    },
    h1: {
        fontSize: 28,
        fontWeight: '700',
        color: Colors.textPrimary,
        letterSpacing: -0.3,
    },
    h2: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.textPrimary,
    },
    h3: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    body: {
        fontSize: 15,
        fontWeight: '400',
        color: Colors.textSecondary,
        lineHeight: 22,
    },
    bodyBold: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    caption: {
        fontSize: 13,
        fontWeight: '500',
        color: Colors.textMuted,
    },
    label: {
        fontSize: 11,
        fontWeight: '700',
        color: Colors.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    stat: {
        fontSize: 36,
        fontWeight: '800',
        color: Colors.textPrimary,
    },
};

export const Shadows = {
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    glow: (color = Colors.primary) => ({
        shadowColor: color,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 12,
    }),
};
