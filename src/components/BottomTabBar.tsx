import React from "react";
import { View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";

const { width } = Dimensions.get("window");

const BottomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
    return (
        <View style={styles.outerContainer}>
            <BlurView intensity={80} tint="dark" style={styles.container}>
                <View style={styles.tabContainer}>
                    {state.routes.map((route, index) => {
                        const { options } = descriptors[route.key];
                        const isFocused = state.index === index;

                        let iconName: keyof typeof Ionicons.glyphMap = "ellipse-outline";
                        let gradientColors: [string, string] = ["#667eea", "#764ba2"];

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
                                    <Ionicons name={iconName} size={24} color="rgba(255,255,255,0.6)" />
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </BlurView>
        </View>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        position: "absolute",
        bottom: 20,
        width: width * 0.85,
        alignSelf: "center",
        borderRadius: 50,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    container: {
        borderRadius: 50,
        overflow: "hidden",
    },
    tabContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        paddingVertical: 14,
    },
    tabItem: {
        alignItems: "center",
        justifyContent: "center",
    },
    activeIconWrapper: {
        width: 46,
        height: 46,
        borderRadius: 23,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#fff",
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
});

export default BottomTabBar;