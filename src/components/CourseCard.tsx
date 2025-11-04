import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    Animated
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Course } from '../types/CourseTypes';

interface CourseCardProps {
    course: Course;
    onPress: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onPress }) => {
    const [scaleAnim] = useState(new Animated.Value(1));

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.98,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            useNativeDriver: true,
        }).start();
    };

    return (
        <Animated.View style={[styles.cardContainer, { transform: [{ scale: scaleAnim }] }]}>
            <TouchableOpacity
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                activeOpacity={1}
            >
                <BlurView intensity={20} tint="light" style={styles.glassContainer}>
                    <View style={styles.imageContainer}>
                        <Image
                            source={{ uri: course.imageUrl }}
                            style={styles.courseImage}
                            resizeMode="cover"
                        />
                        <View style={styles.imageOverlay} />
                    </View>
                    <View style={styles.courseInfo}>
                        <Text style={styles.courseTitle}>{course.name}</Text>
                        <Text style={styles.courseDetails}>
                            {course.duration} | R{course.fee}
                        </Text>
                        <Text
                            style={styles.coursePurpose}
                            numberOfLines={2}
                        >
                            {course.purpose}
                        </Text>
                    </View>
                </BlurView>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        marginBottom: 15,
        borderRadius: 15,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    glassContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 15,
        padding: 10,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.25)',
    },
    imageContainer: {
        position: 'relative',
        width: 100,
        height: 100,
        borderRadius: 10,
        marginRight: 15,
        overflow: 'hidden',
    },
    courseImage: {
        width: '100%',
        height: '100%',
        borderRadius: 10,
    },
    imageOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.1)',
        borderRadius: 10,
    },
    courseInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    courseTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    courseDetails: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.95)',
        marginBottom: 5,
        fontWeight: '600',
    },
    coursePurpose: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.85)',
        lineHeight: 16,
    },
});

export default CourseCard;