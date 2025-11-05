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

    const accentColor = course.type === 'six-month' ? '#48bb78' : '#f6ad55';

    return (
        <View style={styles.container}>
            <LinearGradient colors={gradientColors} style={styles.gradient}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.8}
                >
                    <View style={styles.backButtonCircle}>
                        <Ionicons name="arrow-back" size={22} color="white" />
                    </View>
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
                            <View style={styles.heroContent}>
                                <View style={styles.courseBadge}>
                                    <Text style={styles.courseBadgeText}>
                                        {course.type === 'six-month'
                                            ? '6-MONTH PROGRAM'
                                            : '6-WEEK PROGRAM'}
                                    </Text>
                                </View>
                                <Text style={styles.heroTitle}>{course.name}</Text>
                            </View>
                        </LinearGradient>
                    </View>

                    {/* Quick Info Card */}
                    <View style={styles.quickInfoCard}>
                        <View style={styles.quickInfoRow}>
                            <View style={styles.quickInfoItem}>
                                <Ionicons name="time-outline" size={26} color={accentColor} />
                                <Text style={styles.quickInfoLabel}>Duration</Text>
                                <Text style={styles.quickInfoValue}>{course.duration}</Text>
                            </View>

                            <View style={styles.quickInfoDivider} />

                            <View style={styles.quickInfoItem}>
                                <Ionicons name="cash-outline" size={26} color={accentColor} />
                                <Text style={styles.quickInfoLabel}>Course Fee</Text>
                                <Text style={styles.quickInfoValue}>R{course.fee}</Text>
                            </View>

                            <View style={styles.quickInfoDivider} />

                            <View style={styles.quickInfoItem}>
                                <Ionicons name="school-outline" size={26} color={accentColor} />
                                <Text style={styles.quickInfoLabel}>Certificate</Text>
                                <Text style={styles.quickInfoValue}>Included</Text>
                            </View>
                        </View>
                    </View>

                    {/* Course Purpose Section */}
                    <View style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <Ionicons name="bulb" size={22} color={accentColor} />
                            <Text style={styles.sectionTitle}>Course Purpose</Text>
                        </View>
                        <Text style={styles.purposeText}>{course.purpose}</Text>
                    </View>

                    {/* Course Content Section */}
                    <View style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <Ionicons name="list" size={22} color={accentColor} />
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
                    </View>

                    {/* Key Benefits Section */}
                    <View style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <Ionicons name="star" size={22} color={accentColor} />
                            <Text style={styles.sectionTitle}>Key Benefits</Text>
                        </View>

                        <View style={styles.benefitsList}>
                            <View style={styles.benefitItem}>
                                <Ionicons name="checkmark-circle" size={18} color={accentColor} />
                                <Text style={styles.benefitText}>Hands-on practical training</Text>
                            </View>
                            <View style={styles.benefitItem}>
                                <Ionicons name="checkmark-circle" size={18} color={accentColor} />
                                <Text style={styles.benefitText}>Industry-recognized certification</Text>
                            </View>
                            <View style={styles.benefitItem}>
                                <Ionicons name="checkmark-circle" size={18} color={accentColor} />
                                <Text style={styles.benefitText}>Experienced instructors</Text>
                            </View>
                            <View style={styles.benefitItem}>
                                <Ionicons name="checkmark-circle" size={18} color={accentColor} />
                                <Text style={styles.benefitText}>Flexible payment options</Text>
                            </View>
                            <View style={styles.benefitItem}>
                                <Ionicons name="checkmark-circle" size={18} color={accentColor} />
                                <Text style={styles.benefitText}>Job placement assistance</Text>
                            </View>
                            <View style={styles.benefitItem}>
                                <Ionicons name="checkmark-circle" size={18} color={accentColor} />
                                <Text style={styles.benefitText}>Lifetime access to materials</Text>
                            </View>
                        </View>
                    </View>

                    {/* Course Requirements Section */}
                    <View style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <Ionicons name="information-circle" size={22} color={accentColor} />
                            <Text style={styles.sectionTitle}>Entry Requirements</Text>
                        </View>

                        <Text style={styles.requirementText}>
                            • No prior experience required{'\n'}
                            • Minimum age: 18 years{'\n'}
                            • Basic literacy skills{'\n'}
                            • Passion for learning{'\n'}
                            • Commitment to attend all sessions
                        </Text>
                    </View>

                    {/* Schedule & Venue Section */}
                    <View style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <Ionicons name="calendar" size={22} color={accentColor} />
                            <Text style={styles.sectionTitle}>Schedule & Venue</Text>
                        </View>

                        <View style={styles.scheduleInfo}>
                            <View style={styles.scheduleItem}>
                                <Ionicons name="time" size={16} color="#4a5568" />
                                <Text style={styles.scheduleText}>
                                    Classes: Monday to Friday, 9:00 AM - 3:00 PM
                                </Text>
                            </View>
                            <View style={styles.scheduleItem}>
                                <Ionicons name="location" size={16} color="#4a5568" />
                                <Text style={styles.scheduleText}>
                                    Multiple venues across Johannesburg
                                </Text>
                            </View>
                            <View style={styles.scheduleItem}>
                                <Ionicons name="people" size={16} color="#4a5568" />
                                <Text style={styles.scheduleText}>
                                    Small class sizes (max 15 students)
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Register Button */}
                    <TouchableOpacity
                        style={styles.registerButton}
                        onPress={() => navigation.navigate('CalculateFees')}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={course.type === 'six-month'
                                ? ['#48bb78', '#38a169']
                                : ['#f6ad55', '#ed8936']}
                            style={styles.registerGradient}
                        >
                            <Text style={styles.registerButtonText}>Register for Course</Text>
                            <Ionicons name="arrow-forward" size={22} color="white" />
                        </LinearGradient>
                    </TouchableOpacity>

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
    },
    backButtonCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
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
        padding: 24,
    },
    courseBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 18,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    courseBadgeText: {
        color: 'white',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1,
    },
    heroTitle: {
        fontSize: 36,
        fontWeight: '800',
        color: 'white',
        textShadowColor: 'rgba(0, 0, 0, 0.4)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    quickInfoCard: {
        marginHorizontal: 20,
        marginTop: -30,
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: 'rgba(255,255,255,0.95)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
        padding: 18,
    },
    quickInfoRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    quickInfoItem: { alignItems: 'center', flex: 1 },
    quickInfoLabel: {
        fontSize: 10,
        color: '#a0aec0',
        marginTop: 8,
        marginBottom: 4,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    quickInfoValue: {
        fontSize: 15,
        fontWeight: '700',
        color: '#2d3748',
    },
    quickInfoDivider: {
        width: 1,
        height: 50,
        backgroundColor: '#e2e8f0',
    },
    sectionCard: {
        marginHorizontal: 20,
        marginTop: 18,
        borderRadius: 20,
        padding: 18,
        backgroundColor: 'rgba(255,255,255,0.95)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 14,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#2d3748',
        marginLeft: 10,
    },
    purposeText: {
        fontSize: 15,
        color: '#4a5568',
        lineHeight: 24,
    },
    contentList: { marginTop: 4 },
    contentItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
        backgroundColor: '#f7fafc',
        padding: 12,
        borderRadius: 12,
    },
    contentNumber: {
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    contentNumberText: {
        color: 'white',
        fontSize: 13,
        fontWeight: '700',
    },
    contentText: {
        flex: 1,
        fontSize: 14,
        color: '#2d3748',
        lineHeight: 20,
    },
    benefitsList: { marginTop: 4 },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    benefitText: {
        fontSize: 14,
        color: '#4a5568',
        marginLeft: 10,
        flex: 1,
    },
    requirementText: {
        fontSize: 14,
        color: '#4a5568',
        lineHeight: 24,
    },
    scheduleInfo: { marginTop: 4 },
    scheduleItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        backgroundColor: '#f7fafc',
        padding: 10,
        borderRadius: 10,
    },
    scheduleText: {
        fontSize: 13,
        color: '#2d3748',
        marginLeft: 10,
        flex: 1,
    },
    registerButton: {
        marginHorizontal: 20,
        marginTop: 24,
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 8,
    },
    registerGradient: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 28,
    },
    registerButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: 'white',
        marginRight: 8,
    },
    bottomPadding: { height: 20 },
});

export default CourseDetailsScreen;