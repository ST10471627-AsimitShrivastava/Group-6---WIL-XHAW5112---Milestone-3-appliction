/* ============================================
   CODE ATTRIBUTIONS
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: IIE MAST5112 Module Manual 2025*/
/*AUTHOR: The Independent Institute of Education (Pty) Ltd*/
/*DATE: 07/03/2025*/
/*VERSION: 1.0*/
/*AVAILABLE: https://advtechonline.sharepoint.com/:w:/r/sites/TertiaryStudents/_layouts/15/Doc.aspx?sourcedoc=%7BC4AAF478-96AC-4469-8005-F7CDC4A15EBB%7D&file=MAST5112MM.docx&action=default&mobileredirect=true*/

/* ============================================
   React and React Native Imports
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native - Animated API*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/animated */
import React, { useState } from 'react';

/*CODE ATTRIBUTION*/
/*TITLE: React Native Core Components*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/components-and-apis */
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    Animated
} from 'react-native';

/* ============================================
   Local Project Imports
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript Interfaces in React Native*/
/*AUTHOR: Microsoft Documentation*/
/*DATE: 07/11/2025*/
/*VERSION: Not specified*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/react-&-webpack.html */
import { Course } from '../types/CourseTypes';

/* ============================================
   Functional Component Definition
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Functional Components*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 18.x*/
/*AVAILABLE: https://react.dev/reference/react/Component */
interface CourseCardProps {
    course: Course;
    onPress: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onPress }) => {
    /*CODE ATTRIBUTION*/
    /*TITLE: React Native useState Hook*/
    /*AUTHOR: Meta Platforms, Inc.*/
    /*DATE: 07/11/2025*/
    /*VERSION: 18.x*/
    /*AVAILABLE: https://react.dev/reference/react/useState */
    const [scaleAnim] = useState(new Animated.Value(1));

    /* ============================================
       Animation Handlers
       ============================================ */

    /*CODE ATTRIBUTION*/
    /*TITLE: React Native Animated.spring Example*/
    /*AUTHOR: Meta Platforms, Inc.*/
    /*DATE: 07/11/2025*/
    /*VERSION: 0.76*/
    /*AVAILABLE: https://reactnative.dev/docs/animated#spring */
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

    /* ============================================
       UI Rendering Section
       ============================================ */

    /*CODE ATTRIBUTION*/
    /*TITLE: React Native TouchableOpacity Documentation*/
    /*AUTHOR: Meta Platforms, Inc.*/
    /*DATE: 07/11/2025*/
    /*VERSION: 0.76*/
    /*AVAILABLE: https://reactnative.dev/docs/touchableopacity */
    return (
        <Animated.View style={[styles.cardContainer, { transform: [{ scale: scaleAnim }] }]}>
            <TouchableOpacity
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                activeOpacity={1}
                style={styles.card}
            >
                {/* ============================================
                    Course Image Section
                    ============================================ */}

                /*CODE ATTRIBUTION*/
                /*TITLE: React Native Image Component*/
                /*AUTHOR: Meta Platforms, Inc.*/
                /*DATE: 07/11/2025*/
                /*VERSION: 0.76*/
                /*AVAILABLE: https://reactnative.dev/docs/image */
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: course.imageUrl }}
                        style={styles.courseImage}
                        resizeMode="cover"
                    />
                    <View style={styles.imageGradient} />
                </View>

                {/* ============================================
                    Text Content Section
                    ============================================ */}

                /*CODE ATTRIBUTION*/
                /*TITLE: React Native Text Styling*/
                /*AUTHOR: Meta Platforms, Inc.*/
                /*DATE: 07/11/2025*/
                /*VERSION: 0.76*/
                /*AVAILABLE: https://reactnative.dev/docs/text */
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

/* ============================================
   Stylesheet Definition
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native StyleSheet API*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/stylesheet */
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

/* ============================================
   Component Export
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native Component Export Syntax*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/components-and-apis */
export default CourseCard;

