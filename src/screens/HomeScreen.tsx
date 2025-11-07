/* ============================================
   CODE ATTRIBUTIONS
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React and React Native Core Imports*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/getting-started */

/*CODE ATTRIBUTION*/
/*TITLE: Expo LinearGradient Component for Gradients*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 13.x*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/sdk/linear-gradient/ */

/*CODE ATTRIBUTION*/
/*TITLE: React Navigation Stack Navigator Type Definitions*/
/*AUTHOR: React Navigation Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 6.x*/
/*AVAILABLE: https://reactnavigation.org/docs/typescript/ */

/*CODE ATTRIBUTION*/
/*TITLE: JavaScript Array and Object Manipulation*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*VERSION: N/A*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript */

/*CODE ATTRIBUTION*/
/*TITLE: Responsive Layout using Dimensions API*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/dimensions */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    Dimensions,
    TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

/* ============================================
   DEVICE DIMENSIONS
   ============================================ */
// Dynamically fetches the device width and height.
// This allows responsive sizing for images, hero banners, etc.
const { width, height } = Dimensions.get('window');

/* ============================================
   TYPE DEFINITIONS
   ============================================ */
// This defines the screens available in the navigation stack.
type RootStackParamList = {
    Home: undefined;
    SixMonthCourses: undefined;
    SixWeekCourses: undefined;
};

// Props interface ensures type safety for navigation between screens.
type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

/* ============================================
   HOMESCREEN COMPONENT
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: Functional Component and React.FC Syntax*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 18.x*/
/*AVAILABLE: https://react.dev/reference/react/FunctionComponent */

/**
 * HomeScreen serves as the landing page for the Empowering the Nation app.
 * It introduces the organization, its mission, benefits, and quick access
 * to different course categories (Six-Week and Six-Month Programs).
 */
const HomeScreen: React.FC<Props> = ({ navigation }) => {
    return (
        <View style={styles.container}>
            {/* ============================================
                BACKGROUND GRADIENT
               ============================================ */}
            <LinearGradient
                colors={['#667eea', '#764ba2', '#f093fb']}
                style={styles.gradient}
            >
                {/* ScrollView allows smooth scrolling through long vertical content */}
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {/* ============================================
                        HERO SECTION (Introductory Banner)
                       ============================================ */}
                    <View style={styles.heroSection}>
                        {/* The hero image gives an engaging animated intro */}
                        <Image
                            source={{
                                uri: 'https://mir-s3-cdn-cf.behance.net/project_modules/source/7099fc28008799.56e41b31e770e.gif',
                            }}
                            style={styles.heroImage}
                        />
                        {/* Gradient overlay ensures text contrast over bright images */}
                        <LinearGradient
                            colors={['transparent', 'rgba(102,126,234,0.9)']}
                            style={styles.heroGradient}
                        >
                            <Text style={styles.heroTitle}>Empowering the Nation</Text>
                            <Text style={styles.heroSubtitle}>

                            </Text>
                        </LinearGradient>
                    </View>

                    {/* ============================================
                        LOGO SECTION
                       ============================================ */}
                    <View style={styles.logoContainer}>
                        {/* Organization logo at center for brand identity */}
                        <Image
                            source={require('../images/logo.png')}
                            style={styles.logo}
                        />
                    </View>

                    {/* ============================================
                        INTRODUCTION CARD
                       ============================================ */}
                    <View style={styles.mainCard}>
                        <Text style={styles.title}>Welcome to Excellence</Text>

                        {/* Mission and organizational description */}
                        <Text style={styles.description}>
                            Established in 2022, Empowering the Nation is dedicated to
                            transforming lives through comprehensive skills training. We
                            specialize in empowering domestic workers and gardeners in
                            Johannesburg with marketable skills that open doors to better
                            opportunities.
                        </Text>

                        {/* ============================================
                            QUICK STATISTICS SECTION
                           ============================================ */}
                        <View style={styles.statsContainer}>
                            <View style={styles.statBox}>
                                <Text style={styles.statNumber}>500+</Text>
                                <Text style={styles.statLabel}>Students Trained</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statBox}>
                                <Text style={styles.statNumber}>7</Text>
                                <Text style={styles.statLabel}>Expert Courses</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statBox}>
                                <Text style={styles.statNumber}>95%</Text>
                                <Text style={styles.statLabel}>Success Rate</Text>
                            </View>
                        </View>

                        {/* ============================================
                            MISSION SECTION
                           ============================================ */}
                        <Text style={styles.missionTitle}>Our Mission</Text>
                        <Text style={styles.missionText}>
                            To provide transformative learning experiences that enhance
                            employability, increase earning potential, and create
                            entrepreneurial opportunities for individuals seeking to improve
                            their lives through education and skill development.
                        </Text>

                        {/* ============================================
                            BENEFITS SECTION
                           ============================================ */}
                        <Text style={styles.benefitsTitle}>Why Choose Us?</Text>
                        <View style={styles.benefitsList}>
                            {[
                                'Industry-recognized certifications',
                                'Experienced professional trainers',
                                'Flexible course schedules',
                                'Affordable fee structures',
                                'Hands-on practical training',
                            ].map((benefit, index) => (
                                <View key={index} style={styles.benefitItem}>
                                    <Text style={styles.benefitIcon}>✓</Text>
                                    <Text style={styles.benefitText}>{benefit}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* ============================================
                        COURSE NAVIGATION CARDS
                       ============================================ */}
                    <Text style={styles.sectionTitle}>Explore Our Programs</Text>

                    {/* ---- SIX-MONTH COURSES ---- */}
                    <TouchableOpacity
                        style={styles.courseButton}
                        onPress={() => navigation.navigate('SixMonthCourses')}
                        activeOpacity={0.9}
                    >
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
                            }}
                            style={styles.courseButtonImage}
                        />
                        <LinearGradient
                            colors={['rgba(102,126,234,0.85)', 'rgba(118,75,162,0.85)']}
                            style={styles.courseButtonGradient}
                        >
                            <Text style={styles.courseButtonTitle}>Six-Month Courses</Text>
                            <Text style={styles.courseButtonSubtitle}>
                                Comprehensive long-term programs
                            </Text>
                            <Text style={styles.courseButtonDescription}>
                                First Aid • Sewing • Landscaping • Life Skills
                            </Text>
                            <View style={styles.courseButtonBadge}>
                                <Text style={styles.badgeText}>4 Courses Available</Text>
                            </View>
                        </LinearGradient>
                    </TouchableOpacity>

                    {/* ---- SIX-WEEK COURSES ---- */}
                    <TouchableOpacity
                        style={styles.courseButton}
                        onPress={() => navigation.navigate('SixWeekCourses')}
                        activeOpacity={0.9}
                    >
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
                            }}
                            style={styles.courseButtonImage}
                        />
                        <LinearGradient
                            colors={['rgba(240,147,251,0.85)', 'rgba(245,87,108,0.85)']}
                            style={styles.courseButtonGradient}
                        >
                            <Text style={styles.courseButtonTitle}>Six-Week Courses</Text>
                            <Text style={styles.courseButtonSubtitle}>
                                Intensive short-term training
                            </Text>
                            <Text style={styles.courseButtonDescription}>
                                Child Minding • Cooking • Garden Maintenance
                            </Text>
                            <View style={styles.courseButtonBadge}>
                                <Text style={styles.badgeText}>3 Courses Available</Text>
                            </View>
                        </LinearGradient>
                    </TouchableOpacity>

                    {/* ============================================
                        EXTRA SCROLL PADDING
                       ============================================ */}
                    <View style={styles.bottomPadding} />
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

/* ============================================
   STYLESHEET SECTION
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native StyleSheet and Flexbox Layout*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/stylesheet */

/*CODE ATTRIBUTION*/
/*TITLE: LinearGradient Styling Techniques*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 13.x*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/sdk/linear-gradient/ */

/*CODE ATTRIBUTION*/
/*TITLE: TouchableOpacity for Button Interaction*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/touchableopacity */

const styles = StyleSheet.create({
    container: { flex: 1 },
    gradient: { flex: 1 },
    scrollContainer: { flexGrow: 1, paddingBottom: 100 },
    heroSection: { width: width, height: height * 0.35, position: 'relative' },
    heroImage: { width: '100%', height: '100%' },
    heroGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        justifyContent: 'flex-end',
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: 'white',
        marginBottom: 8,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    heroSubtitle: {
        fontSize: 16,
        color: 'white',
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    logoContainer: {
        width: 160,
        height: 160,
        borderRadius: 80,
        alignSelf: 'center',
        marginTop: -80,
        backgroundColor: '#fff',
        padding: 8,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.5)',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
    },
    logo: { width: '100%', height: '100%', borderRadius: 72 },
    mainCard: {
        marginHorizontal: 20,
        marginTop: 24,
        borderRadius: 24,
        padding: 24,
        backgroundColor: 'rgba(255,255,255,0.95)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#2d3748',
        marginBottom: 16,
        textAlign: 'center',
    },
    description: {
        fontSize: 15,
        color: '#4a5568',
        lineHeight: 24,
        marginBottom: 24,
        textAlign: 'center',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginBottom: 24,
        paddingVertical: 20,
        backgroundColor: '#f7fafc',
        borderRadius: 16,
    },
    statBox: { alignItems: 'center', flex: 1 },
    statNumber: { fontSize: 28, fontWeight: '800', color: '#667eea', marginBottom: 4 },
    statLabel: {
        fontSize: 12,
        color: '#718096',
        textAlign: 'center',
        fontWeight: '600',
    },
    statDivider: { width: 1, height: 40, backgroundColor: '#e2e8f0' },
    missionTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#2d3748',
        marginBottom: 12,
        marginTop: 8,
    },
    missionText: { fontSize: 14, color: '#4a5568', lineHeight: 22, marginBottom: 24 },
    benefitsTitle: { fontSize: 22, fontWeight: '700', color: '#2d3748', marginBottom: 16 },
    benefitsList: { marginBottom: 8 },
    benefitItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    benefitIcon: { fontSize: 18, color: '#48bb78', marginRight: 12, fontWeight: 'bold' },
    benefitText: { fontSize: 14, color: '#4a5568', flex: 1 },
    sectionTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: 'white',
        textAlign: 'center',
        marginTop: 32,
        marginBottom: 20,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    courseButton: {
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 20,
        overflow: 'hidden',
        height: 260,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 8,
    },
    courseButtonImage: { width: '100%', height: '100%', position: 'absolute' },
    courseButtonGradient: { flex: 1, padding: 24, justifyContent: 'center' },
    courseButtonTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: 'white',
        marginBottom: 8,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    courseButtonSubtitle: {
        fontSize: 15,
        color: 'rgba(255,255,255,0.95)',
        marginBottom: 12,
        fontWeight: '600',
    },
    courseButtonDescription: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.9)',
        marginBottom: 16,
        lineHeight: 20,
    },
    courseButtonBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    badgeText: { color: 'white', fontSize: 12, fontWeight: '700' },
    bottomPadding: { height: 20 },
});

/*CODE ATTRIBUTION*/
/*TITLE: Export Default Component Syntax*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/exporting-and-importing */

// Exporting HomeScreen as default to make it usable in the navigation stack
export default HomeScreen;