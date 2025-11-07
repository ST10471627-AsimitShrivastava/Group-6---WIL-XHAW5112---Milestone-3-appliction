/*CODE ATTRIBUTION*/
/*TITLE: IIE MAST5112 Module Manual 2025*/
/*AUTHOR: The Independent Institute of Education (Pty) Ltd*/
/*DATE: 07/03/2025*/
/*VERSION: 1.0*/
/*AVAILABLE: https://advtechonline.sharepoint.com/:w:/r/sites/TertiaryStudents/_layouts/15/Doc.aspx?sourcedoc=%7BC4AAF478-96AC-4469-8005-F7CDC4A15EBB%7D&file=MAST5112MM.docx&action=default&mobileredirect=true*/

/*CODE ATTRIBUTION*/
/*TITLE: KeyboardAvoidingView – React Native Documentation*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/keyboardavoidingview */

/*CODE ATTRIBUTION*/
/*TITLE: React Navigation – NavigationContainer*/
/*AUTHOR: React Navigation Contributors*/
/*DATE: 15/10/2025*/
/*VERSION: 6.1*/
/*AVAILABLE: https://reactnavigation.org/docs/navigation-container */

/*CODE ATTRIBUTION*/
/*TITLE: React Navigation – Bottom Tab Navigator*/
/*AUTHOR: React Navigation Contributors*/
/*DATE: 15/10/2025*/
/*VERSION: 6.1*/
/*AVAILABLE: https://reactnavigation.org/docs/bottom-tab-navigator */

/*CODE ATTRIBUTION*/
/*TITLE: React Native Picker Documentation*/
/*AUTHOR: React Native Community*/
/*DATE: 15/10/2025*/
/*VERSION: 2.6.1*/
/*AVAILABLE: https://github.com/react-native-picker/picker */

/*CODE ATTRIBUTION*/
/*TITLE: W3Schools – React Native Tutorial*/
/*AUTHOR: Refsnes Data*/
/*DATE: 15/10/2025*/
/*VERSION: 1.0*/
/*AVAILABLE: https://www.w3schools.com/react/react_native_intro.asp */

/*CODE ATTRIBUTION*/
/*TITLE: Expo ImageBackground Reference*/
/*AUTHOR: Expo Documentation*/
/*DATE: 15/10/2025*/
/*VERSION: 50.0*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/react-native/imagebackground/ */

/*CODE ATTRIBUTION*/
/*TITLE: Dimensions API – React Native Docs*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/dimensions */


/*CODE ATTRIBUTION*/
/*TITLE: React Native - React Navigation Bottom Tabs*/
/*AUTHOR: React Navigation Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 6.x*/
/*AVAILABLE: https://reactnavigation.org/docs/bottom-tab-navigator */

/*CODE ATTRIBUTION*/
/*TITLE: Expo Linear Gradient Documentation*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 13.x*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/sdk/linear-gradient/ */

/*CODE ATTRIBUTION*/
/*TITLE: Ionicons - Expo Vector Icons*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 14.x*/
/*AVAILABLE: https://docs.expo.dev/guides/icons/ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native - Dimensions API*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/dimensions */

/* ============================================
   CODE ATTRIBUTIONS
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: IIE MAST5112 Module Manual 2025*/
/*AUTHOR: The Independent Institute of Education (Pty) Ltd*/
/*DATE: 07/03/2025*/
/*VERSION: 1.0*/
/*AVAILABLE: https://advtechonline.sharepoint.com/:w:/r/sites/TertiaryStudents/_layouts/15/Doc.aspx?sourcedoc=%7BC4AAF478-96AC-4469-8005-F7CDC4A15EBB%7D&file=MAST5112MM.docx&action=default&mobileredirect=true*/

import React from "react";

/* ============================================
   React Native Components and APIs
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: Dimensions API – React Native Docs*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/dimensions */
import { View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";

/* ============================================
   Expo Libraries
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: Expo Linear Gradient Documentation*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 13.x*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/sdk/linear-gradient/ */
import { LinearGradient } from "expo-linear-gradient";

/*CODE ATTRIBUTION*/
/*TITLE: Ionicons - Expo Vector Icons*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 14.x*/
/*AVAILABLE: https://docs.expo.dev/guides/icons/ */
import { Ionicons } from "@expo/vector-icons";

/* ============================================
   React Navigation
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native - React Navigation Bottom Tabs*/
/*AUTHOR: React Navigation Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 6.x*/
/*AVAILABLE: https://reactnavigation.org/docs/bottom-tab-navigator */
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";

// Get the screen width to make our tab bar responsive
const { width } = Dimensions.get("window");

/* ============================================
   Component Description
   ============================================ */

/**
 * Custom Bottom Tab Bar Component
 * 
 * This component creates a beautiful floating tab bar with gradient effects
 * for active tabs. It replaces the default React Navigation bottom tabs
 * with a more modern, iOS-style floating design.
 * 
 * Features:
 * - Floating design with shadow effects
 * - Gradient backgrounds for active tabs
 * - Custom icon mapping for each route
 * - Smooth animations and haptic feedback ready
 * - Responsive width (90% of screen)
 */

/*CODE ATTRIBUTION*/
/*TITLE: W3Schools – React Native Tutorial*/
/*AUTHOR: Refsnes Data*/
/*DATE: 15/10/2025*/
/*VERSION: 1.0*/
/*AVAILABLE: https://www.w3schools.com/react/react_native_intro.asp */
const BottomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
    return (
        <View style={styles.outerContainer}>
            {/* Subtle gradient background for the entire tab bar */}
            <LinearGradient
                colors={['rgba(255, 255, 255, 0.95)', 'rgba(255, 255, 255, 0.98)']}
                style={styles.container}
            >
                <View style={styles.tabContainer}>
                    {/* Loop through each route/tab defined in our navigator */}
                    {state.routes.map((route, index) => {
                        const { options } = descriptors[route.key];
                        const isFocused = state.index === index;

                        let iconName: keyof typeof Ionicons.glyphMap = "ellipse-outline";
                        let gradientColors: [string, string] = ["#667eea", "#764ba2"];

                        /**
                         * Icon and Color Mapping
                         * 
                         * Each route gets its own unique icon and gradient color scheme.
                         */
                        switch (route.name) {
                            case "Home":
                                iconName = isFocused ? "home" : "home-outline";
                                gradientColors = ["#667eea", "#764ba2"];
                                break;
                            case "SixMonthCourses":
                                iconName = isFocused ? "book" : "book-outline";
                                gradientColors = ["#f093fb", "#f5576c"];
                                break;
                            case "SixWeekCourses":
                                iconName = isFocused ? "time" : "time-outline";
                                gradientColors = ["#4facfe", "#00f2fe"];
                                break;
                            case "CalculateFees":
                                iconName = isFocused ? "calculator" : "calculator-outline";
                                gradientColors = ["#43e97b", "#38f9d7"];
                                break;
                            case "Contact":
                                iconName = isFocused ? "call" : "call-outline";
                                gradientColors = ["#fa709a", "#fee140"];
                                break;
                        }

                        /**
                         * Handle tab press
                         * 
                         * This follows React Navigation’s official event handling pattern.
                         */

                        /*CODE ATTRIBUTION*/
                        /*TITLE: React Navigation – NavigationContainer*/
                        /*AUTHOR: React Navigation Contributors*/
                        /*DATE: 15/10/2025*/
                        /*VERSION: 6.1*/
                        /*AVAILABLE: https://reactnavigation.org/docs/navigation-container */
                        const onPress = () => {
                            const event = navigation.emit({
                                type: "tabPress",
                                target: route.key,
                                canPreventDefault: true,
                            });
                            if (!isFocused && !event.defaultPrevented) {
                                navigation.navigate(route.name);
                            }
                        };

                        return (
                            <TouchableOpacity
                                key={route.key}
                                accessibilityRole="button"
                                accessibilityState={isFocused ? { selected: true } : {}}
                                onPress={onPress}
                                style={styles.tabItem}
                                activeOpacity={0.7}
                            >
                                {/* Active tab shows gradient background */}
                                {isFocused ? (
                                    <LinearGradient
                                        colors={gradientColors}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        style={styles.activeIconWrapper}
                                    >
                                        <Ionicons name={iconName} size={24} color="#fff" />
                                    </LinearGradient>
                                ) : (
                                    <Ionicons name={iconName} size={24} color="#999" />
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </LinearGradient>
        </View>
    );
};

/* ============================================
   Stylesheet Section
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: Expo ImageBackground Reference*/
/*AUTHOR: Expo Documentation*/
/*DATE: 15/10/2025*/
/*VERSION: 50.0*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/react-native/imagebackground/ */
const styles = StyleSheet.create({
    outerContainer: {
        position: "absolute",
        bottom: 20,
        width: width * 0.9,
        alignSelf: "center",
        borderRadius: 25,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
    },
    container: {
        borderRadius: 25,
        overflow: "hidden",
    },
    tabContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        paddingVertical: 12,
    },
    tabItem: {
        alignItems: "center",
        justifyContent: "center",
    },
    activeIconWrapper: {
        width: 50,
        height: 50,
        borderRadius: 25,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
});

/* ============================================
   Export Component
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: KeyboardAvoidingView – React Native Documentation*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/keyboardavoidingview */
export default BottomTabBar;