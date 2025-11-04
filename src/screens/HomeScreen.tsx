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
import { BlurView } from 'expo-blur';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

const { width, height } = Dimensions.get('window');

type RootStackParamList = {
    Home: undefined;
    SixMonthCourses: undefined;
    SixWeekCourses: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#667eea', '#764ba2', '#f093fb']}
                style={styles.gradient}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Hero Section */}
                    <View style={styles.heroSection}>
                        <Image
                            source={{
                                uri: 'https://mir-s3-cdn-cf.behance.net/project_modules/source/7099fc28008799.56e41b31e770e.gif',
                            }}
                            style={styles.heroImage}
                        />
                        <BlurView intensity={80} style={styles.heroOverlay}>
                            <Text style={styles.heroTitle}>Empowering the Nation</Text>
                            <Text style={styles.heroSubtitle}></Text>
                            <Text style={styles.heroSubtitle}></Text>
                        </BlurView>
                    </View>

                    {/* Logo Container */}
                    <BlurView intensity={60} style={styles.logoContainer}>
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&q=80',
                            }}
                            style={styles.logo}
                        />
                    </BlurView>

                    {/* Main Content Card */}
                    <BlurView intensity={40} tint="light" style={styles.mainCard}>
                        <LinearGradient
                            colors={['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.1)']}
                            style={styles.cardGradient}
                        >
                            <Text style={styles.title}>Welcome to Excellence</Text>

                            <Text style={styles.description}>
                                Established in 2022, Empowering the Nation is dedicated to
                                transforming lives through comprehensive skills training. We
                                specialize in empowering domestic workers and gardeners in
                                Johannesburg with marketable skills that open doors to better
                                opportunities.
                            </Text>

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

                            <Text style={styles.missionTitle}>Our Mission</Text>
                            <Text style={styles.missionText}>
                                To provide transformative learning experiences that enhance
                                employability, increase earning potential, and create
                                entrepreneurial opportunities for individuals seeking to improve
                                their lives through education and skill development.
                            </Text>

                            <Text style={styles.benefitsTitle}>Why Choose Us?</Text>
                            <View style={styles.benefitsList}>
                                <View style={styles.benefitItem}>
                                    <Text style={styles.benefitIcon}>✓</Text>
                                    <Text style={styles.benefitText}>Industry-recognized certifications</Text>
                                </View>
                                <View style={styles.benefitItem}>
                                    <Text style={styles.benefitIcon}>✓</Text>
                                    <Text style={styles.benefitText}>Experienced professional trainers</Text>
                                </View>
                                <View style={styles.benefitItem}>
                                    <Text style={styles.benefitIcon}>✓</Text>
                                    <Text style={styles.benefitText}>Flexible course schedules</Text>
                                </View>
                                <View style={styles.benefitItem}>
                                    <Text style={styles.benefitIcon}>✓</Text>
                                    <Text style={styles.benefitText}>Affordable fee structures</Text>
                                </View>
                                <View style={styles.benefitItem}>
                                    <Text style={styles.benefitIcon}>✓</Text>
                                    <Text style={styles.benefitText}>Hands-on practical training</Text>
                                </View>
                            </View>
                        </LinearGradient>
                    </BlurView>

                    {/* Course Selection Cards */}
                    <Text style={styles.sectionTitle}>Explore Our Programs</Text>

                    <TouchableOpacity
                        style={styles.courseButton}
                        onPress={() => navigation.navigate('SixMonthCourses')}
                        activeOpacity={0.8}
                    >
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
                            }}
                            style={styles.courseButtonImage}
                        />
                        <BlurView intensity={70} style={styles.courseButtonOverlay}>
                            <LinearGradient
                                colors={['rgba(102,126,234,0.8)', 'rgba(118,75,162,0.8)']}
                                style={styles.courseButtonGradient}
                            >
                                <Text style={styles.courseButtonTitle}>Six-Month Courses</Text>
                                <Text style={styles.courseButtonSubtitle}>
                                    Comprehensive 12-week programs
                                </Text>
                                <Text style={styles.courseButtonDescription}>
                                    First Aid • Sewing • Landscaping • Life Skills
                                </Text>
                                <View style={styles.courseButtonBadge}>
                                    <Text style={styles.badgeText}>4 Courses Available</Text>
                                </View>
                            </LinearGradient>
                        </BlurView>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.courseButton}
                        onPress={() => navigation.navigate('SixWeekCourses')}
                        activeOpacity={0.8}
                    >
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
                            }}
                            style={styles.courseButtonImage}
                        />
                        <BlurView intensity={70} style={styles.courseButtonOverlay}>
                            <LinearGradient
                                colors={['rgba(240,147,251,0.8)', 'rgba(245,87,108,0.8)']}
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
                        </BlurView>
                    </TouchableOpacity>

                    {/* Bottom Padding */}
                    <View style={styles.bottomPadding} />
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        flex: 1,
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
    heroOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 30,
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    heroTitle: {
        fontSize: 36,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    heroSubtitle: {
        fontSize: 18,
        color: 'white',
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    logoContainer: {
        width: 180,
        height: 180,
        borderRadius: 90,
        alignSelf: 'center',
        marginTop: -90,
        backgroundColor: 'rgba(255,255,255,0.2)',
        padding: 10,
        borderWidth: 5,
        borderColor: 'rgba(255,255,255,0.3)',
        overflow: 'hidden',
    },
    logo: {
        width: '100%',
        height: '100%',
        borderRadius: 80,
    },
    mainCard: {
        marginHorizontal: 20,
        marginTop: 30,
        borderRadius: 30,
        overflow: 'hidden',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    cardGradient: {
        padding: 25,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 20,
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    description: {
        fontSize: 16,
        color: 'white',
        lineHeight: 26,
        marginBottom: 25,
        textAlign: 'center',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginBottom: 30,
        paddingVertical: 20,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 20,
    },
    statBox: {
        alignItems: 'center',
        flex: 1,
    },
    statNumber: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
    },
    statLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: 'rgba(255,255,255,0.3)',
    },
    missionTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 15,
        marginTop: 10,
    },
    missionText: {
        fontSize: 15,
        color: 'rgba(255,255,255,0.95)',
        lineHeight: 24,
        marginBottom: 25,
    },
    benefitsTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 15,
    },
    benefitsList: {
        marginBottom: 10,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    benefitIcon: {
        fontSize: 20,
        color: '#4ade80',
        marginRight: 12,
        fontWeight: 'bold',
    },
    benefitText: {
        fontSize: 15,
        color: 'white',
        flex: 1,
    },
    sectionTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        marginTop: 40,
        marginBottom: 25,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    courseButton: {
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 25,
        overflow: 'hidden',
        height: 280,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
    courseButtonImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    courseButtonOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    courseButtonGradient: {
        flex: 1,
        padding: 25,
        justifyContent: 'center',
    },
    courseButtonTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    courseButtonSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.95)',
        marginBottom: 12,
    },
    courseButtonDescription: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        marginBottom: 15,
        lineHeight: 20,
    },
    courseButtonBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255,255,255,0.3)',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.4)',
    },
    badgeText: {
        color: 'white',
        fontSize: 13,
        fontWeight: '600',
    },
    bottomPadding: {
        height: 20,
    },
});

export default HomeScreen;