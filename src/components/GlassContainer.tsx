import React from 'react';
import { ViewStyle, StyleSheet, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';

interface GlassContainerProps {
    children: React.ReactNode;
    style?: ViewStyle;
    gradient?: [string, string, ...string[]]; // fixed type
    intensity?: number;
}

const { width } = Dimensions.get('window');

const GlassContainer: React.FC<GlassContainerProps> = ({
    children,
    style,
    gradient = ['#6a11cb', '#2575fc'],
    intensity = 50,
}) => {
    return (
        <LinearGradient
            colors={gradient}
            style={styles.container}
        >
            <BlurView
                intensity={intensity}
                style={[styles.glassContainer, style]}
            >
                {children}
            </BlurView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    glassContainer: {
        width: width * 0.9,
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
});

export default GlassContainer;