/* ============================================
   CODE ATTRIBUTIONS
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native Core Components and API*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/getting-started */

/*CODE ATTRIBUTION*/
/*TITLE: React Native Animated API (timing, spring, parallel)*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/animated */

/*CODE ATTRIBUTION*/
/*TITLE: Expo LinearGradient Component*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 13.x*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/sdk/linear-gradient/ */

/*CODE ATTRIBUTION*/
/*TITLE: React Navigation Stack Navigation and replace() Method*/
/*AUTHOR: React Navigation Team*/
/*DATE: 07/11/2025*/
/*VERSION: 6.x*/
/*AVAILABLE: https://reactnavigation.org/docs/navigation-prop/ */

/*CODE ATTRIBUTION*/
/*TITLE: useEffect and useRef React Hooks*/
/*AUTHOR: React Team, Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 18.x*/
/*AVAILABLE: https://react.dev/reference/react/useEffect */

/*CODE ATTRIBUTION*/
/*TITLE: Dimensions API for Responsive UI*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/dimensions */

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript Interface and Generic Type Usage*/
/*AUTHOR: Microsoft Documentation*/
/*DATE: 07/11/2025*/
/*VERSION: 5.x*/
/*AVAILABLE: https://www.typescriptlang.org/docs/ */

/*CODE ATTRIBUTION*/
/*TITLE: setTimeout and clearTimeout Functions*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*VERSION: N/A*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/API/setTimeout */

import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    Animated,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

/* ============================================
   SCREEN DIMENSIONS
   ============================================ */
// Dimensions are fetched dynamically to ensure that the animation and
// background layout render correctly across different devices (phones, tablets, etc.).
const { width, height } = Dimensions.get('window');

/* ============================================
   TYPE DEFINITIONS
   ============================================ */
// Defines all routes accessible through this stack.
// The WelcomeScreen is the entry point, and MainTabs is the home navigation area.
type RootStackParamList = {
    Welcome: undefined;
    MainTabs: undefined;
};

// TypeScript prop typing for the screen ensures correct navigation behavior.
type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

/* ============================================
   COMPONENT: WelcomeScreen
   ============================================ */
// This is the introductory splash screen that users see first when they launch the app.
// It uses subtle animations (fade-in + scaling) to provide a premium, polished experience.

const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
    /* ============================================
       ANIMATION SETUP
       ============================================ */
    // useRef ensures animation values persist across re-renders without resetting.
    const fadeAnim = useRef(new Animated.Value(0)).current;   // controls opacity fade
    const scaleAnim = useRef(new Animated.Value(0.3)).current; // controls logo scaling

    /* ============================================
       EFFECT: RUN ON COMPONENT MOUNT
       ============================================ */
    useEffect(() => {
        // The Animated.parallel() method runs both animations at the same time.
        Animated.parallel([
            // Fades the entire content from transparent to visible.
            Animated.timing(fadeAnim, {
                toValue: 1,         // Final opacity (1 = fully visible)
                duration: 1000,     // 1-second fade duration
                useNativeDriver: true,
            }),
            // Spring animation adds a natural "bounce-in" effect to the scaling.
            Animated.spring(scaleAnim, {
                toValue: 1,         // Final scale (normal size)
                tension: 10,        // Controls stiffness of the spring
                friction: 2,        // Adds subtle damping for smoother effect
                useNativeDriver: true,
            }),
        ]).start();

        // After a 3-second delay, automatically navigate to MainTabs.
        // The navigation.replace() method removes this screen from the stack,
        // ensuring users cannot go back to it with the back button.
        const timer = setTimeout(() => {
            navigation.replace('MainTabs');
        }, 3000);

        // Clean-up function clears the timer to prevent memory leaks.
        return () => clearTimeout(timer);
    }, []);

    /* ============================================
       RENDER SECTION
       ============================================ */
    return (
        <LinearGradient
            colors={['#667eea', '#764ba2', '#f093fb']}
            style={styles.container}
        >
            {/* Animated wrapper containing all splash elements */}
            <Animated.View
                style={[
                    styles.content,
                    {
                        opacity: fadeAnim,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                {/* ============================================
                    LOGO SECTION
                   ============================================ */}
                <View style={styles.logoContainer}>
                    <Image
                        source={require('../images/logo.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>

                {/* ============================================
                    TITLE + BRANDING TEXT
                   ============================================ */}
                <Text style={styles.title}>Empowering the Nation</Text>
                <Text style={styles.subtitle}>Skills for Success</Text>

                {/* ============================================
                    TAGLINE (INSPIRATIONAL TEXT)
                   ============================================ */}
                <View style={styles.taglineContainer}>
                    <Text style={styles.tagline}>Transform Your Future</Text>
                </View>
            </Animated.View>
        </LinearGradient>
    );
};

/* ============================================
   STYLESHEET
   ============================================ */
// The styles below focus on achieving a centered and visually balanced layout.
// Key design principles applied: alignment, contrast, shadow depth, and color balance.

const styles = StyleSheet.create({
    /* The main gradient container filling the entire screen */
    container: {
        flex: 1,
        justifyContent: 'center',   // Centers vertically
        alignItems: 'center',       // Centers horizontally
    },

    /* Content wrapper (logo + text) aligned centrally */
    content: {
        alignItems: 'center',
        justifyContent: 'center',
    },

    /* Circular logo background with a soft shadow and translucent overlay */
    logoContainer: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10, // Adds Android shadow
    },

    /* Main circular logo */
    logo: {
        width: 160,
        height: 160,
        borderRadius: 80,
    },

    /* Large bold title: the brand name */
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 10,
        letterSpacing: 1,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },

    /* Subheading below the main title */
    subtitle: {
        fontSize: 18,
        color: 'rgba(255, 255, 255, 0.9)',
        textAlign: 'center',
        marginBottom: 40,
        letterSpacing: 0.5,
    },

    /* Tagline section with frosted glass-like background */
    taglineContainer: {
        paddingHorizontal: 30,
        paddingVertical: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 25,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },

    /* Tagline text styling */
    tagline: {
        fontSize: 16,
        color: '#fff',
        fontWeight: '600',
        letterSpacing: 1,
    },
});

/*CODE ATTRIBUTION*/
/*TITLE: React Native Default Export Syntax*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://reactnative.dev/docs/exporting-and-importing */

// Exporting this component so that it can be used as the app's launch screen.
export default WelcomeScreen;