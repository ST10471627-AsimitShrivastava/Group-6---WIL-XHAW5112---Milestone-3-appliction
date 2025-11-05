import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    Animated
} from 'react-native';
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
                style={styles.card}
            >
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: course.imageUrl }}
                        style={styles.courseImage}
                        resizeMode="cover"
                    />
                    <View style={styles.imageGradient} />
                </View>
                <View style={styles.courseInfo}>
                    <Text style={styles.courseTitle} numberOfLines={1}>{course.name}</Text>
                    <Text style={styles.courseDetails}>
                        {course.duration} • R{course.fee}
                    </Text>
                    <Text
                        style={styles.coursePurpose}
                        numberOfLines={2}
                    >
                        {course.purpose}
                    </Text>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        marginBottom: 16,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    card: {
        flexDirection: 'row',
        overflow: 'hidden',
    },
    imageContainer: {
        position: 'relative',
        width: 110,
        height: 110,
    },
    courseImage: {
        width: '100%',
        height: '100%',
    },
    imageGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '50%',
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    courseInfo: {
        flex: 1,
        padding: 14,
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    courseTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2d3748',
        marginBottom: 6,
    },
    courseDetails: {
        fontSize: 14,
        color: '#718096',
        marginBottom: 6,
        fontWeight: '600',
    },
    coursePurpose: {
        fontSize: 13,
        color: '#a0aec0',
        lineHeight: 18,
    },
});

export default CourseCard;