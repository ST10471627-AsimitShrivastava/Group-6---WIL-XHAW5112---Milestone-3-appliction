import React from 'react';
import { ViewStyle, StyleSheet, Dimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface GlassContainerProps {
    children: React.ReactNode;
    style?: ViewStyle;
    gradient?: [string, string, ...string[]];
}

const { width } = Dimensions.get('window');

const GlassContainer: React.FC<GlassContainerProps> = ({
    children,
    style,
    gradient = ['#6a11cb', '#2575fc'],
}) => {
    return (
        <LinearGradient
            colors={gradient}
            style={styles.container}
        >
            <View style={[styles.glassContainer, style]}>
                {children}
            </View>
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
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
});

export default GlassContainer;