/* ============================================
   CODE ATTRIBUTIONS
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native Core Components Documentation*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/getting-started */

/*CODE ATTRIBUTION*/
/*TITLE: Expo LinearGradient Component*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 13.x*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/sdk/linear-gradient/ */

/*CODE ATTRIBUTION*/
/*TITLE: FlatList Component for Efficient List Rendering*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/flatlist */

/*CODE ATTRIBUTION*/
/*TITLE: React Navigation Stack and TypeScript Typing*/
/*AUTHOR: React Navigation Team*/
/*DATE: 07/11/2025*/
/*VERSION: 6.x*/
/*AVAILABLE: https://reactnavigation.org/docs/typescript/ */

/*CODE ATTRIBUTION*/
/*TITLE: Array.slice() and Array.map() Methods*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*VERSION: N/A*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array */

/*CODE ATTRIBUTION*/
/*TITLE: Exporting Components in React*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/exporting-and-importing */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

/* ============================================
   DEVICE DIMENSIONS
   ============================================ */
// Here, we dynamically extract the device's screen width.
// This ensures that layout elements scale proportionally across devices,
// maintaining a consistent and responsive visual structure.
const { width } = Dimensions.get('window');

/* ============================================
   TYPE DEFINITIONS
   ============================================ */
// This section defines our TypeScript interface and navigation props.
// The Course interface describes what data each course object contains.
// Using TypeScript here prevents bugs and enforces structure in the dataset.

interface Course {
    id: number;
    name: string;
    type: 'six-week' | 'six-month';
    fee: number;
    purpose: string;
    content: string[];
    duration: string;
    imageUrl: string;
}

type RootStackParamList = {
    Home: undefined;
    SixMonthCourses: undefined;
    SixWeekCourses: undefined;
    CourseDetails: { course: Course };
};

type Props = NativeStackScreenProps<RootStackParamList, 'SixWeekCourses'>;

/* ============================================
   COURSE DATA
   ============================================ */
// These are the predefined "six-week" course options offered.
// Each entry includes details such as the course name, type, fee, purpose,
// content overview, and hero image.
// The data simulates what would typically be fetched from an API or database.

const sixWeekCourses: Course[] = [
    {
        id: 5,
        name: 'Child Minding',
        type: 'six-week',
        fee: 750,
        purpose: 'To provide basic child and baby care',
        content: [
            'Birth to six-month old baby needs',
            'Seven-month to one year old needs',
            'Toddler needs',
            'Educational toys',
        ],
        duration: '6 weeks',
        imageUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    },
    {
        id: 6,
        name: 'Cooking',
        type: 'six-week',
        fee: 750,
        purpose: 'To prepare and cook nutritious family meals',
        content: [
            'Nutritional requirements for a healthy body',
            'Types of protein, carbohydrates and vegetables',
            'Planning meals',
            'Tasty and nutritious recipes',
            'Preparation and cooking of meals',
        ],
        duration: '6 weeks',
        imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
    },
    {
        id: 7,
        name: 'Garden Maintenance',
        type: 'six-week',
        fee: 750,
        purpose:
            'To provide basic knowledge of watering, pruning and planting in a domestic garden',
        content: [
            'Water restrictions and the watering requirements of indigenous and exotic plants',
            'Pruning and propagation of plants',
            'Planting techniques for different plant types',
        ],
        duration: '6 weeks',
        imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    },
];

/* ============================================
   COMPONENT: SixWeekCoursesScreen
   ============================================ */
// This is the main functional component responsible for displaying all
// the six-week courses in a visually rich and accessible layout.
// It uses a FlatList for efficient rendering, meaning only visible items
// are drawn on the screen to improve performance on mobile devices.

const SixWeekCoursesScreen: React.FC<Props> = ({ navigation }) => {
    /**
     * This function defines how each course card is rendered.
     * Each card displays an image, title, course duration, fee, and highlights.
     * The TouchableOpacity allows interaction—when tapped,
     * the user is navigated to a detailed view of the selected course.
     */
    const renderCourseItem = ({ item }: { item: Course }) => (
        <TouchableOpacity
            style={styles.courseCard}
            onPress={() => navigation.navigate('CourseDetails', { course: item })}
            activeOpacity={0.9}
        >
            {/* Background Image */}
            <Image source={{ uri: item.imageUrl }} style={styles.courseImage} />

            {/* Gradient Overlay for text readability */}
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.7)']}
                style={styles.courseGradient}
            >
                <View style={styles.courseContent}>
                    {/* Header Section — Title, Duration, and Fee */}
                    <View style={styles.courseHeader}>
                        <View style={styles.courseTitleContainer}>
                            <Text style={styles.courseName}>{item.name}</Text>
                            <View style={styles.durationBadge}>
                                <Text style={styles.durationText}>{item.duration}</Text>
                            </View>
                        </View>

                        {/* Fee Badge visually emphasizes course cost */}
                        <View style={styles.feeBadge}>
                            <Text style={styles.feeText}>R{item.fee}</Text>
                        </View>
                    </View>

                    {/* Course Purpose (short paragraph) */}
                    <Text style={styles.coursePurpose} numberOfLines={2}>
                        {item.purpose}
                    </Text>

                    {/* Course Content Highlights — only top 3 shown */}
                    <View style={styles.contentPreview}>
                        <Text style={styles.contentTitle}>Course Highlights:</Text>
                        {item.content.slice(0, 3).map((contentItem, index) => (
                            <View key={index} style={styles.contentItem}>
                                <Text style={styles.contentBullet}>•</Text>
                                <Text style={styles.contentText} numberOfLines={1}>
                                    {contentItem}
                                </Text>
                            </View>
                        ))}
                        {item.content.length > 3 && (
                            <Text style={styles.moreContent}>
                                +{item.content.length - 3} more topics
                            </Text>
                        )}
                    </View>

                    {/* Call to Action: "View Details" */}
                    <View style={styles.viewDetailsButton}>
                        <Text style={styles.viewDetailsText}>View Full Details →</Text>
                    </View>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );

    /* ============================================
       MAIN RENDER SECTION
       ============================================ */
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#f093fb', '#f5576c', '#4facfe']}
                style={styles.gradient}
            >
                {/* HEADER SECTION */}
                <View style={styles.header}>
                    <Image
                        source={{
                            uri: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80',
                        }}
                        style={styles.headerIcon}
                    />
                    <View style={styles.headerTextContainer}>
                        <Text style={styles.headerTitle}>Six-Week Courses</Text>
                        <Text style={styles.headerSubtitle}>
                            Intensive short-term programs
                        </Text>
                    </View>
                </View>

                {/* INFORMATION CARD SECTION */}
                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                            <Text style={styles.infoNumber}>3</Text>
                            <Text style={styles.infoLabel}>Available Courses</Text>
                        </View>
                        <View style={styles.infoDivider} />
                        <View style={styles.infoItem}>
                            <Text style={styles.infoNumber}>6 Weeks</Text>
                            <Text style={styles.infoLabel}>Duration</Text>
                        </View>
                        <View style={styles.infoDivider} />
                        <View style={styles.infoItem}>
                            <Text style={styles.infoNumber}>R750</Text>
                            <Text style={styles.infoLabel}>Per Course</Text>
                        </View>
                    </View>
                </View>

                {/* COURSE LIST — RENDERED USING FLATLIST */}
                <FlatList
                    data={sixWeekCourses}
                    renderItem={renderCourseItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                />
            </LinearGradient>
        </View>
    );
};

/* ============================================
   STYLESHEET SECTION
   ============================================ */
// The styles below define the overall look and feel of the screen.
// They make use of React Native's Flexbox system for responsive layout,
// shadows for depth, and gradients for modern design aesthetics.

const styles = StyleSheet.create({
    container: { flex: 1 },
    gradient: { flex: 1 },

    /* Header Section */
    header: {
        marginTop: 50,
        marginHorizontal: 20,
        borderRadius: 20,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.95)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    headerIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        marginRight: 14,
        borderWidth: 2,
        borderColor: '#e2e8f0',
    },
    headerTextContainer: { flex: 1 },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#2d3748',
        marginBottom: 4,
    },
    headerSubtitle: { fontSize: 13, color: '#718096', fontWeight: '500' },

    /* Information Card */
    infoCard: {
        marginHorizontal: 20,
        marginTop: 14,
        marginBottom: 18,
        borderRadius: 18,
        padding: 16,
        backgroundColor: 'rgba(255,255,255,0.95)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    infoRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
    infoItem: { alignItems: 'center', flex: 1 },
    infoNumber: { fontSize: 20, fontWeight: '800', color: '#f093fb', marginBottom: 4 },
    infoLabel: { fontSize: 10, color: '#718096', textAlign: 'center', fontWeight: '600' },
    infoDivider: { width: 1, height: 35, backgroundColor: '#e2e8f0' },

    /* List Layout */
    listContainer: { paddingHorizontal: 20, paddingBottom: 100 },
    courseCard: {
        marginBottom: 24,
        borderRadius: 20,
        overflow: 'hidden',
        height: 360,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 8,
    },
    courseImage: { width: '100%', height: '100%', position: 'absolute' },
    courseGradient: { flex: 1, justifyContent: 'flex-end' },
    courseContent: { padding: 18 },

    /* Course Header Styling */
    courseHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    courseTitleContainer: { flex: 1, marginRight: 10 },
    courseName: {
        fontSize: 26,
        fontWeight: '800',
        color: 'white',
        marginBottom: 6,
        textShadowColor: 'rgba(0, 0, 0, 0.4)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    durationBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    durationText: { color: 'white', fontSize: 11, fontWeight: '700' },

    /* Fee Badge */
    feeBadge: {
        backgroundColor: '#f6ad55',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    feeText: {
        color: 'white',
        fontSize: 17,
        fontWeight: '800',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },

    /* Course Description */
    coursePurpose: { fontSize: 15, color: 'white', lineHeight: 22, marginBottom: 14 },
    contentPreview: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 14,
        padding: 14,
        marginBottom: 14,
    },
    contentTitle: { fontSize: 13, fontWeight: '700', color: 'white', marginBottom: 8 },
    contentItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
    contentBullet: { color: '#f6ad55', fontSize: 14, marginRight: 8, marginTop: 2 },
    contentText: { color: 'rgba(255,255,255,0.95)', fontSize: 12, flex: 1, lineHeight: 16 },
    moreContent: {
        color: '#f6ad55',
        fontSize: 11,
        fontWeight: '700',
        marginTop: 4,
        fontStyle: 'italic',
    },

    /* View Details Button */
    viewDetailsButton: {
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    viewDetailsText: { color: 'white', fontSize: 14, fontWeight: '700' },
});

/*CODE ATTRIBUTION*/
/*TITLE: React Native Export Default*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://reactnative.dev/docs/exporting-and-importing */

// Export allows this screen to be accessed from other parts of the app.
export default SixWeekCoursesScreen;