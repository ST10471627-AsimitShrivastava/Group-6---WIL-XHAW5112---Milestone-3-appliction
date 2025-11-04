import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

const { width, height } = Dimensions.get('window');

interface Course {
    id: string;
    name: string;
    type: 'six-week' | 'six-month';
    purpose: string;
    duration: string;
    fee: number;
    imageUrl: string;
    content: string[];
}

type RootStackParamList = {
    CourseDetails: { course: Course };
    CalculateFees: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'CourseDetails'>;

const CourseDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
    const { course } = route.params;

    const gradientColors =
        course.type === 'six-month'
            ? ['#667eea', '#764ba2', '#f093fb']
            : ['#f093fb', '#f5576c', '#4facfe'];

    const accentColor = course.type === 'six-month' ? '#4ade80' : '#fbbf24';

    return (
        <View style={styles.container}>
            <LinearGradient colors={gradientColors} style={styles.gradient}>
                {/* Back Button */}
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.8}
                >
                    <BlurView intensity={60} style={styles.backButtonBlur}>
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </BlurView>
                </TouchableOpacity>

                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Hero Image Section */}
                    <View style={styles.heroSection}>
                        <Image
                            source={{ uri: course.imageUrl }}
                            style={styles.heroImage}
                        />
                        <LinearGradient
                            colors={['transparent', 'rgba(0,0,0,0.7)']}
                            style={styles.heroGradient}
                        >
                            <BlurView intensity={40} style={styles.heroContent}>
                                <View style={styles.courseBadge}>
                                    <Text style={styles.courseBadgeText}>
                                        {course.type === 'six-month'
                                            ? '6-MONTH PROGRAM'
                                            : '6-WEEK PROGRAM'}
                                    </Text>
                                </View>
                                <Text style={styles.heroTitle}>{course.name}</Text>
                            </BlurView>
                        </LinearGradient>
                    </View>

                    {/* Quick Info Card */}
                    <BlurView intensity={60} style={styles.quickInfoCard}>
                        <LinearGradient
                            colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
                            style={styles.quickInfoGradient}
                        >
                            <View style={styles.quickInfoRow}>
                                <View style={styles.quickInfoItem}>
                                    <Ionicons name="time-outline" size={28} color={accentColor} />
                                    <Text style={styles.quickInfoLabel}>Duration</Text>
                                    <Text style={styles.quickInfoValue}>{course.duration}</Text>
                                </View>

                                <View style={styles.quickInfoDivider} />

                                <View style={styles.quickInfoItem}>
                                    <Ionicons name="cash-outline" size={28} color={accentColor} />
                                    <Text style={styles.quickInfoLabel}>Course Fee</Text>
                                    <Text style={styles.quickInfoValue}>R{course.fee}</Text>
                                </View>

                                <View style={styles.quickInfoDivider} />

                                <View style={styles.quickInfoItem}>
                                    <Ionicons name="school-outline" size={28} color={accentColor} />
                                    <Text style={styles.quickInfoLabel}>Certificate</Text>
                                    <Text style={styles.quickInfoValue}>Included</Text>
                                </View>
                            </View>
                        </LinearGradient>
                    </BlurView>

                    {/* Course Purpose Section */}
                    <BlurView intensity={50} style={styles.sectionCard}>
                        <LinearGradient
                            colors={['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.1)']}
                            style={styles.sectionGradient}
                        >
                            <View style={styles.sectionHeader}>
                                <Ionicons name="bulb" size={24} color={accentColor} />
                                <Text style={styles.sectionTitle}>Course Purpose</Text>
                            </View>
                            <Text style={styles.purposeText}>{course.purpose}</Text>
                        </LinearGradient>
                    </BlurView>

                    {/* Course Content Section */}
                    <BlurView intensity={50} style={styles.sectionCard}>
                        <LinearGradient
                            colors={['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.1)']}
                            style={styles.sectionGradient}
                        >
                            <View style={styles.sectionHeader}>
                                <Ionicons name="list" size={24} color={accentColor} />
                                <Text style={styles.sectionTitle}>What You'll Learn</Text>
                            </View>

                            <View style={styles.contentList}>
                                {course.content.map((item, index) => (
                                    <View key={index} style={styles.contentItem}>
                                        <View style={[styles.contentNumber, { backgroundColor: accentColor }]}>
                                            <Text style={styles.contentNumberText}>{index + 1}</Text>
                                        </View>
                                        <Text style={styles.contentText}>{item}</Text>
                                    </View>
                                ))}
                            </View>
                        </LinearGradient>
                    </BlurView>

                    {/* Key Benefits Section */}
                    <BlurView intensity={50} style={styles.sectionCard}>
                        <LinearGradient
                            colors={['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.1)']}
                            style={styles.sectionGradient}
                        >
                            <View style={styles.sectionHeader}>
                                <Ionicons name="star" size={24} color={accentColor} />
                                <Text style={styles.sectionTitle}>Key Benefits</Text>
                            </View>

                            <View style={styles.benefitsList}>
                                <View style={styles.benefitItem}>
                                    <Ionicons name="checkmark-circle" size={20} color={accentColor} />
                                    <Text style={styles.benefitText}>Hands-on practical training</Text>
                                </View>
                                <View style={styles.benefitItem}>
                                    <Ionicons name="checkmark-circle" size={20} color={accentColor} />
                                    <Text style={styles.benefitText}>Industry-recognized certification</Text>
                                </View>
                                <View style={styles.benefitItem}>
                                    <Ionicons name="checkmark-circle" size={20} color={accentColor} />
                                    <Text style={styles.benefitText}>Experienced instructors</Text>
                                </View>
                                <View style={styles.benefitItem}>
                                    <Ionicons name="checkmark-circle" size={20} color={accentColor} />
                                    <Text style={styles.benefitText}>Flexible payment options</Text>
                                </View>
                                <View style={styles.benefitItem}>
                                    <Ionicons name="checkmark-circle" size={20} color={accentColor} />
                                    <Text style={styles.benefitText}>Job placement assistance</Text>
                                </View>
                                <View style={styles.benefitItem}>
                                    <Ionicons name="checkmark-circle" size={20} color={accentColor} />
                                    <Text style={styles.benefitText}>Lifetime access to course materials</Text>
                                </View>
                            </View>
                        </LinearGradient>
                    </BlurView>

                    {/* Course Requirements Section */}
                    <BlurView intensity={50} style={styles.sectionCard}>
                        <LinearGradient
                            colors={['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.1)']}
                            style={styles.sectionGradient}
                        >
                            <View style={styles.sectionHeader}>
                                <Ionicons name="information-circle" size={24} color={accentColor} />
                                <Text style={styles.sectionTitle}>Entry Requirements</Text>
                            </View>

                            <Text style={styles.requirementText}>
                                • No prior experience required{'\n'}
                                • Minimum age: 18 years{'\n'}
                                • Basic literacy skills{'\n'}
                                • Passion for learning{'\n'}
                                • Commitment to attend all sessions
                            </Text>
                        </LinearGradient>
                    </BlurView>

                    {/* Schedule & Venue Section */}
                    <BlurView intensity={50} style={styles.sectionCard}>
                        <LinearGradient
                            colors={['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.1)']}
                            style={styles.sectionGradient}
                        >
                            <View style={styles.sectionHeader}>
                                <Ionicons name="calendar" size={24} color={accentColor} />
                                <Text style={styles.sectionTitle}>Schedule & Venue</Text>
                            </View>

                            <View style={styles.scheduleInfo}>
                                <View style={styles.scheduleItem}>
                                    <Ionicons name="time" size={18} color="white" />
                                    <Text style={styles.scheduleText}>
                                        Classes: Monday to Friday, 9:00 AM - 3:00 PM
                                    </Text>
                                </View>
                                <View style={styles.scheduleItem}>
                                    <Ionicons name="location" size={18} color="white" />
                                    <Text style={styles.scheduleText}>
                                        Multiple venues across Johannesburg
                                    </Text>
                                </View>
                                <View style={styles.scheduleItem}>
                                    <Ionicons name="people" size={18} color="white" />
                                    <Text style={styles.scheduleText}>
                                        Small class sizes (max 15 students)
                                    </Text>
                                </View>
                            </View>
                        </LinearGradient>
                    </BlurView>

                    {/* Register Button */}
                    <TouchableOpacity
                        style={styles.registerButton}
                        onPress={() => navigation.navigate('CalculateFees')}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={course.type === 'six-month'
                                ? ['#4ade80', '#22c55e']
                                : ['#fbbf24', '#f59e0b']}
                            style={styles.registerGradient}
                        >
                            <Text style={styles.registerButtonText}>Register for Course</Text>
                            <Ionicons name="arrow-forward" size={24} color="white" />
                        </LinearGradient>
                    </TouchableOpacity>

                    {/* Bottom Padding */}
                    <View style={styles.bottomPadding} />
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    gradient: { flex: 1 },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        zIndex: 10,
        borderRadius: 25,
        overflow: 'hidden',
    },
    backButtonBlur: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: 100,
    },
    heroSection: {
        width: width,
        height: height * 0.4,
        position: 'relative',
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    heroGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60%',
        justifyContent: 'flex-end',
    },
    heroContent: {
        padding: 25,
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    courseBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255,255,255,0.3)',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.4)',
    },
    courseBadgeText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    heroTitle: {
        fontSize: 40,
        fontWeight: 'bold',
        color: 'white',
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    quickInfoCard: {
        marginHorizontal: 20,
        marginTop: -30,
        borderRadius: 25,
        overflow: 'hidden',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
    quickInfoGradient: { padding: 20 },
    quickInfoRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    quickInfoItem: { alignItems: 'center', flex: 1 },
    quickInfoLabel: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 8,
        marginBottom: 5,
    },
    quickInfoValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
    },
    quickInfoDivider: {
        width: 1,
        height: 50,
        backgroundColor: 'rgba(255,255,255,0.3)',
    },
    sectionCard: {
        marginHorizontal: 20,
        marginTop: 20,
        borderRadius: 25,
        overflow: 'hidden',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 5,
    },
    sectionGradient: { padding: 20 },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'white',
        marginLeft: 12,
    },
    purposeText: {
        fontSize: 16,
        color: 'white',
        lineHeight: 26,
    },
    contentList: { marginTop: 5 },
    contentItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 15,
        backgroundColor: 'rgba(255,255,255,0.1)',
        padding: 15,
        borderRadius: 15,
    },
    contentNumber: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    contentNumberText: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    contentText: {
        flex: 1,
        fontSize: 15,
        color: 'white',
        lineHeight: 22,
    },
    benefitsList: { marginTop: 5 },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    benefitText: {
        fontSize: 15,
        color: 'white',
        marginLeft: 12,
        flex: 1,
    },
    requirementText: {
        fontSize: 15,
        color: 'white',
        lineHeight: 26,
    },
    scheduleInfo: { marginTop: 5 },
    scheduleItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        backgroundColor: 'rgba(255,255,255,0.1)',
        padding: 12,
        borderRadius: 12,
    },
    scheduleText: {
        fontSize: 14,
        color: 'white',
        marginLeft: 12,
        flex: 1,
    },
    registerButton: {
        marginHorizontal: 20,
        marginTop: 30,
        borderRadius: 30,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
    registerGradient: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 18,
        paddingHorizontal: 30,
    },
    registerButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        marginRight: 10,
    },
    bottomPadding: { height: 20 },
});

export default CourseDetailsScreen;
