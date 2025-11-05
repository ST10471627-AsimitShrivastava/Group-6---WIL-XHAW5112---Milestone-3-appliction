import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    Dimensions,
    SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

const { width } = Dimensions.get('window');

interface Course {
    id: number;
    name: string;
    type: 'six-month' | 'six-week';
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

type Props = NativeStackScreenProps<RootStackParamList, 'SixMonthCourses'>;

const sixMonthCourses: Course[] = [
    {
        id: 1,
        name: 'First Aid',
        type: 'six-month',
        fee: 1500,
        purpose: 'To provide first aid awareness and basic life support',
        content: [
            'Wounds and bleeding',
            'Burns and fractures',
            'Emergency scene management',
            'Cardio-Pulmonary Resuscitation (CPR)',
            'Respiratory distress e.g., Choking, blocked airway',
        ],
        duration: '6 months',
        imageUrl: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=800&q=80',
    },
    {
        id: 2,
        name: 'Sewing',
        type: 'six-month',
        fee: 1500,
        purpose: 'To provide alterations and new garment tailoring services',
        content: [
            'Types of stitches',
            'Threading a sewing machine',
            'Sewing buttons, zips, hems and seams',
            'Alterations',
            'Designing and sewing new garments',
        ],
        duration: '6 months',
        imageUrl: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=800&q=80',
    },
    {
        id: 3,
        name: 'Landscaping',
        type: 'six-month',
        fee: 1500,
        purpose: 'To provide landscaping services for new and established gardens',
        content: [
            'Indigenous and exotic plants and trees',
            'Fixed structures (fountains, statues, benches, tables, built-in braai)',
            'Balancing of plants and trees in a garden',
            'Aesthetics of plant shapes and colours',
            'Garden layout',
        ],
        duration: '6 months',
        imageUrl: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80',
    },
    {
        id: 4,
        name: 'Life Skills',
        type: 'six-month',
        fee: 1500,
        purpose: 'To provide skills to navigate basic life necessities',
        content: [
            'Opening a bank account',
            'Basic labour law (know your rights)',
            'Basic reading and writing literacy',
            'Basic numeric literacy',
        ],
        duration: '6 months',
        imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    },
];

const SixMonthCoursesScreen: React.FC<Props> = ({ navigation }) => {
    const renderCourseItem = ({ item }: { item: Course }) => (
        <TouchableOpacity
            style={styles.courseCard}
            onPress={() => navigation.navigate('CourseDetails', { course: item })}
            activeOpacity={0.9}
        >
            <Image source={{ uri: item.imageUrl }} style={styles.courseImage} />
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.7)']}
                style={styles.courseGradient}
            >
                <View style={styles.courseContent}>
                    <View style={styles.courseHeader}>
                        <View style={styles.courseTitleContainer}>
                            <Text style={styles.courseName}>{item.name}</Text>
                            <View style={styles.durationBadge}>
                                <Text style={styles.durationText}>{item.duration}</Text>
                            </View>
                        </View>

                        <View style={styles.feeBadge}>
                            <Text style={styles.feeText}>R{item.fee}</Text>
                        </View>
                    </View>

                    <Text style={styles.coursePurpose} numberOfLines={2}>
                        {item.purpose}
                    </Text>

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

                    <View style={styles.viewDetailsButton}>
                        <Text style={styles.viewDetailsText}>View Full Details →</Text>
                    </View>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <LinearGradient colors={['#667eea', '#764ba2', '#f093fb']} style={styles.gradient}>
                {/* Header Section */}
                <View style={styles.header}>
                    <Image
                        source={{
                            uri: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80',
                        }}
                        style={styles.headerIcon}
                    />
                    <View style={styles.headerTextContainer}>
                        <Text style={styles.headerTitle}>Six-Month Courses</Text>
                        <Text style={styles.headerSubtitle}>
                            Comprehensive long-term programs
                        </Text>
                    </View>
                </View>

                {/* Info Card */}
                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                            <Text style={styles.infoNumber}>4</Text>
                            <Text style={styles.infoLabel}>Available Courses</Text>
                        </View>
                        <View style={styles.infoDivider} />
                        <View style={styles.infoItem}>
                            <Text style={styles.infoNumber}>6 Months</Text>
                            <Text style={styles.infoLabel}>Duration</Text>
                        </View>
                        <View style={styles.infoDivider} />
                        <View style={styles.infoItem}>
                            <Text style={styles.infoNumber}>R1,500</Text>
                            <Text style={styles.infoLabel}>Per Course</Text>
                        </View>
                    </View>
                </View>

                {/* Courses List */}
                <FlatList
                    data={sixMonthCourses}
                    renderItem={renderCourseItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={[styles.listContainer, { paddingBottom: 160 }]}
                    showsVerticalScrollIndicator={false}
                />
            </LinearGradient>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    gradient: { flex: 1 },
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
    infoNumber: { fontSize: 20, fontWeight: '800', color: '#667eea', marginBottom: 4 },
    infoLabel: { fontSize: 10, color: '#718096', textAlign: 'center', fontWeight: '600' },
    infoDivider: { width: 1, height: 35, backgroundColor: '#e2e8f0' },
    listContainer: { paddingHorizontal: 20 },
    courseCard: {
        marginBottom: 24,
        borderRadius: 20,
        overflow: 'hidden',
        minHeight: 360,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 8,
    },
    courseImage: { width: '100%', height: '100%', position: 'absolute' },
    courseGradient: { flex: 1, justifyContent: 'flex-end' },
    courseContent: { padding: 18 },
    courseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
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
    feeBadge: {
        backgroundColor: '#48bb78',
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
    coursePurpose: { fontSize: 15, color: 'white', lineHeight: 22, marginBottom: 14 },
    contentPreview: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 14,
        padding: 14,
        marginBottom: 14,
    },
    contentTitle: { fontSize: 13, fontWeight: '700', color: 'white', marginBottom: 8 },
    contentItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
    contentBullet: { color: '#48bb78', fontSize: 14, marginRight: 8, marginTop: 2 },
    contentText: { color: 'rgba(255,255,255,0.95)', fontSize: 12, flex: 1, lineHeight: 16 },
    moreContent: {
        color: '#48bb78',
        fontSize: 11,
        fontWeight: '700',
        marginTop: 4,
        fontStyle: 'italic',
    },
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

export default SixMonthCoursesScreen;