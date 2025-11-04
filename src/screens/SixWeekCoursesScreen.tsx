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
import { BlurView } from 'expo-blur';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

const { width } = Dimensions.get('window');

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
    imageUrl: 'https://plus.unsplash.com/premium_photo-1681842149009-a040e02cadf2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1428',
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
    imageUrl: 'https://images.unsplash.com/photo-1528712306091-ed0763094c98?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=740',
  },
  {
    id: 7,
    name: 'Garden Maintenance',
    type: 'six-week',
    fee: 750,
    purpose: 'To provide basic knowledge of watering, pruning and planting in a domestic garden',
    content: [
      'Water restrictions and the watering requirements of indigenous and exotic plants',
      'Pruning and propagation of plants',
      'Planting techniques for different plant types',
    ],
    duration: '6 weeks',
    imageUrl: 'https://images.unsplash.com/photo-1734303023491-db8037a21f09?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=3042',
  },
];

const SixWeekCoursesScreen: React.FC<Props> = ({ navigation }) => {
  const renderCourseItem = ({ item }: { item: Course }) => (
    <TouchableOpacity
      style={styles.courseCard}
      onPress={() => navigation.navigate('CourseDetails', { course: item })}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.courseImage} />

      <BlurView intensity={80} style={styles.courseOverlay}>
        <LinearGradient
          colors={['rgba(240,147,251,0.3)', 'rgba(245,87,108,0.5)']}
          style={styles.courseGradient}
        >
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
        </LinearGradient>
      </BlurView>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#f093fb', '#f5576c', '#4facfe']} style={styles.gradient}>
        {/* Header Section */}
        <BlurView intensity={60} style={styles.header}>
          <LinearGradient
            colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
            style={styles.headerGradient}
          >
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80',
              }}
              style={styles.headerIcon}
            />
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>Six-Week Courses</Text>
              <Text style={styles.headerSubtitle}>
                Intensive short-term training programs
              </Text>
            </View>
          </LinearGradient>
        </BlurView>

        {/* Info Card */}
        <BlurView intensity={40} style={styles.infoCard}>
          <LinearGradient
            colors={['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.1)']}
            style={styles.infoGradient}
          >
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
          </LinearGradient>
        </BlurView>

        {/* Courses List */}
        <FlatList
          data={sixWeekCourses}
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
    borderRadius: 25,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  headerGradient: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  headerIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  headerTextContainer: { flex: 1 },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.9)' },
  infoCard: {
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  infoGradient: { padding: 15 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  infoItem: { alignItems: 'center', flex: 1 },
  infoNumber: { fontSize: 22, fontWeight: 'bold', color: 'white', marginBottom: 5 },
  infoLabel: { fontSize: 11, color: 'rgba(255,255,255,0.9)', textAlign: 'center' },
  infoDivider: { width: 1, height: 35, backgroundColor: 'rgba(255,255,255,0.3)' },
  listContainer: { paddingHorizontal: 20 },
  courseCard: {
    marginBottom: 30,
    borderRadius: 25,
    overflow: 'hidden',
    minHeight: 380,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 12,
  },
  courseImage: { width: '100%', height: '100%', position: 'absolute' },
  courseOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)' },
  courseGradient: { flex: 1, padding: 20, justifyContent: 'space-between' },
  courseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  courseTitleContainer: { flex: 1, marginRight: 10 },
  courseName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  durationBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  durationText: { color: 'white', fontSize: 12, fontWeight: '600' },
  feeBadge: {
    backgroundColor: 'rgba(250,204,21,0.9)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  feeText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  coursePurpose: { fontSize: 16, color: 'white', lineHeight: 24, marginVertical: 15 },
  contentPreview: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  contentTitle: { fontSize: 14, fontWeight: 'bold', color: 'white', marginBottom: 10 },
  contentItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  contentBullet: { color: '#fbbf24', fontSize: 16, marginRight: 8, marginTop: 2 },
  contentText: { color: 'rgba(255,255,255,0.95)', fontSize: 13, flex: 1, lineHeight: 18 },
  moreContent: {
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
    fontStyle: 'italic',
  },
  viewDetailsButton: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    marginBottom: 10,
  },
  viewDetailsText: { color: 'white', fontSize: 15, fontWeight: 'bold' },
});

export default SixWeekCoursesScreen;
