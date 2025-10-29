import { StyleSheet } from 'react-native';

const colors = {
    primary: '#6200EE',      // Color principal
    secondary: '#03DAC6',    // Color secundario
    background: '#f5f5f5',   // Fondo general
    surface: '#FFFFFF',      // Fondo de tarjetas/elementos
    text: '#333333',        // Texto principal
    textLight: '#666666',   // Texto secundario
    error: '#B00020',       // Color de error
    success: '#4CAF50',     // Color de éxito
    warning: '#FF9800',     // Color de advertencia
    button: {
        primary: '#6200EE',
        secondary: '#03DAC6',
        danger: '#B00020',
        text: '#FFFFFF',
    }
};

const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
};

const GlobalStyles = StyleSheet.create({
    // Contenedores
    container: {
        flex: 1,
        padding: spacing.md,
    },
    backgroundImage: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    card: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 12,
        padding: spacing.md,
        marginVertical: spacing.sm,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },

    // Textos
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: spacing.md,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 20,
        fontWeight: '600',
        color: colors.text,
        marginBottom: spacing.sm,
    },
    text: {
        fontSize: 16,
        color: colors.text,
        marginBottom: spacing.xs,
    },
    textLight: {
        fontSize: 14,
        color: colors.textLight,
    },

    // Inputs
    input: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.textLight,
        borderRadius: 8,
        padding: spacing.md,
        fontSize: 16,
        color: colors.text,
        marginBottom: spacing.sm,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },

    // Botones
    button: {
        backgroundColor: colors.button.primary,
        borderRadius: 8,
        padding: spacing.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: spacing.sm,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
    },
    buttonSecondary: {
        backgroundColor: colors.button.secondary,
    },
    buttonDanger: {
        backgroundColor: colors.button.danger,
    },
    buttonText: {
        color: colors.button.text,
        fontSize: 16,
        fontWeight: '600',
    },

    // Lista de jugadores
    playerList: {
        marginVertical: spacing.md,
    },
    playerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: 8,
        padding: spacing.sm,
        marginBottom: spacing.sm,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.18,
        shadowRadius: 1.0,
    },
    playerNumber: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.sm,
    },
    playerNumberText: {
        color: colors.button.text,
        fontWeight: 'bold',
        fontSize: 14,
    },

    // Elementos específicos del juego
    gameHeader: {
        marginBottom: spacing.xl,
        alignItems: 'center',
    },
    gameControls: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: spacing.lg,
    },
    errorText: {
        color: colors.error,
        fontSize: 14,
        textAlign: 'center',
        marginVertical: spacing.sm,
    },
    successText: {
        color: colors.success,
        fontSize: 14,
        textAlign: 'center',
        marginVertical: spacing.sm,
    },
});

export default GlobalStyles;