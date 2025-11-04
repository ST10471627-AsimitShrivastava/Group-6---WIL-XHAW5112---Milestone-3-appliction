import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Dimensions,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Checkbox from 'expo-checkbox';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Define Course interface
interface Course {
    id: string;
    name: string;
    type: 'six-month' | 'six-week';
    fee: number;
    duration: string;
}

// ALL COURSES - Six Month Courses
const sixMonthCourses: Course[] = [
    {
        id: '1',
        name: 'First Aid',
        type: 'six-month',
        fee: 1500,
        duration: '6 months',
    },
    {
        id: '2',
        name: 'Sewing',
        type: 'six-month',
        fee: 1500,
        duration: '6 months',
    },
    {
        id: '3',
        name: 'Landscaping',
        type: 'six-month',
        fee: 1500,
        duration: '6 months',
    },
    {
        id: '4',
        name: 'Life Skills',
        type: 'six-month',
        fee: 1500,
        duration: '6 months',
    },
];

// ALL COURSES - Six Week Courses
const sixWeekCourses: Course[] = [
    {
        id: '5',
        name: 'Child Minding',
        type: 'six-week',
        fee: 750,
        duration: '6 weeks',
    },
    {
        id: '6',
        name: 'Cooking',
        type: 'six-week',
        fee: 750,
        duration: '6 weeks',
    },
    {
        id: '7',
        name: 'Garden Maintenance',
        type: 'six-week',
        fee: 750,
        duration: '6 weeks',
    },
];

// Combine all courses
const allCourses = [...sixMonthCourses, ...sixWeekCourses];

// Type for the calculated fee details
interface FeeDetails {
    subtotal: number;
    discountRate: number;
    discountAmount: number;
    vatRate: number;
    vatAmount: number;
    total: number;
}

const CalculateFeesScreen: React.FC = () => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [selectedCourses, setSelectedCourses] = useState<Course[]>([]);
    const [calculatedFees, setCalculatedFees] = useState<FeeDetails | null>(null);

    const toggleCourseSelection = (course: Course) => {
        setSelectedCourses((current) =>
            current.some((c) => c.id === course.id)
                ? current.filter((c) => c.id !== course.id)
                : [...current, course]
        );
    };

    const calculateDiscount = (numCourses: number): number => {
        if (numCourses === 1) return 0;
        if (numCourses === 2) return 0.05;
        if (numCourses === 3) return 0.10;
        if (numCourses > 3) return 0.15;
        return 0;
    };

    const calculateFees = () => {
        if (!name.trim()) {
            Alert.alert('Error', 'Please enter your name');
            return;
        }
        if (!phone.trim()) {
            Alert.alert('Error', 'Please enter your phone number');
            return;
        }
        if (!email.trim()) {
            Alert.alert('Error', 'Please enter your email address');
            return;
        }
        if (selectedCourses.length === 0) {
            Alert.alert('Error', 'Please select at least one course');
            return;
        }

        const subtotal = selectedCourses.reduce((total, course) => total + course.fee, 0);
        const discountRate = calculateDiscount(selectedCourses.length);
        const discountAmount = subtotal * discountRate;
        const subtotalAfterDiscount = subtotal - discountAmount;
        const vatRate = 0.15;
        const vatAmount = subtotalAfterDiscount * vatRate;
        const total = subtotalAfterDiscount + vatAmount;

        const feeDetails: FeeDetails = {
            subtotal,
            discountRate: discountRate * 100,
            discountAmount,
            vatRate: vatRate * 100,
            vatAmount,
            total,
        };

        setCalculatedFees(feeDetails);
    };

    const renderCourseCheckboxes = (courses: Course[], type: 'six-month' | 'six-week') => (
        <View style={styles.courseSection}>
            <View style={styles.courseSectionHeader}>
                <Ionicons
                    name={type === 'six-month' ? 'book' : 'time'}
                    size={24}
                    color="#fff"
                />
                <Text style={styles.courseTypeTitle}>
                    {type === 'six-month' ? 'Six-Month Courses' : 'Six-Week Courses'}
                </Text>
            </View>
            {courses.map((course) => (
                <TouchableOpacity
                    key={course.id}
                    onPress={() => toggleCourseSelection(course)}
                    activeOpacity={0.7}
                >
                    <BlurView
                        intensity={30}
                        tint="light"
                        style={[
                            styles.checkboxContainer,
                            selectedCourses.some((c) => c.id === course.id) && styles.checkboxContainerSelected,
                        ]}
                    >
                        <Checkbox
                            value={selectedCourses.some((c) => c.id === course.id)}
                            onValueChange={() => toggleCourseSelection(course)}
                            color={
                                selectedCourses.some((c) => c.id === course.id)
                                    ? '#f093fb'
                                    : 'rgba(255,255,255,0.3)'
                            }
                            style={styles.checkbox}
                        />
                        <View style={styles.checkboxContent}>
                            <Text style={styles.checkboxLabel}>{course.name}</Text>
                            <Text style={styles.checkboxPrice}>R{course.fee}</Text>
                        </View>
                        {selectedCourses.some((c) => c.id === course.id) && (
                            <Ionicons name="checkmark-circle" size={24} color="#f093fb" />
                        )}
                    </BlurView>
                </TouchableOpacity>
            ))}
        </View>
    );

    return (
        <View style={styles.container}>
            <LinearGradient colors={['#667eea', '#764ba2', '#f093fb']} style={styles.gradientBackground}>
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                >
                    <BlurView intensity={20} tint="light" style={styles.headerContainer}>
                        <Ionicons name="calculator" size={40} color="#fff" />
                        <Text style={styles.title}>Calculate Course Fees</Text>
                        <Text style={styles.subtitle}>Get your personalized quote</Text>
                    </BlurView>

                    <BlurView intensity={30} tint="light" style={styles.glassContainer}>
                        <View style={styles.inputSection}>
                            <Text style={styles.sectionLabel}>
                                <Ionicons name="person-outline" size={18} color="#fff" /> Your Details
                            </Text>

                            <View style={styles.inputWrapper}>
                                <Ionicons name="person" size={20} color="rgba(255,255,255,0.7)" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Full Name"
                                    placeholderTextColor="rgba(255,255,255,0.5)"
                                    value={name}
                                    onChangeText={setName}
                                />
                            </View>

                            <View style={styles.inputWrapper}>
                                <Ionicons name="call" size={20} color="rgba(255,255,255,0.7)" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Phone Number"
                                    placeholderTextColor="rgba(255,255,255,0.5)"
                                    keyboardType="phone-pad"
                                    value={phone}
                                    onChangeText={setPhone}
                                />
                            </View>

                            <View style={styles.inputWrapper}>
                                <Ionicons name="mail" size={20} color="rgba(255,255,255,0.7)" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Email Address"
                                    placeholderTextColor="rgba(255,255,255,0.5)"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    value={email}
                                    onChangeText={setEmail}
                                />
                            </View>
                        </View>

                        <View style={styles.coursesSection}>
                            <Text style={styles.sectionLabel}>
                                <Ionicons name="list-outline" size={18} color="#fff" /> Select Courses
                            </Text>
                            {renderCourseCheckboxes(sixMonthCourses, 'six-month')}
                            {renderCourseCheckboxes(sixWeekCourses, 'six-week')}
                        </View>

                        {selectedCourses.length > 0 && (
                            <BlurView intensity={40} tint="light" style={styles.selectedCoursesInfo}>
                                <Text style={styles.selectedCoursesText}>
                                    {selectedCourses.length} course{selectedCourses.length > 1 ? 's' : ''} selected
                                </Text>
                            </BlurView>
                        )}

                        <TouchableOpacity
                            style={styles.calculateButton}
                            onPress={calculateFees}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={['#f093fb', '#f5576c']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.gradientButton}
                            >
                                <Ionicons name="calculator" size={24} color="#fff" />
                                <Text style={styles.calculateButtonText}>Calculate Total</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        {calculatedFees && (
                            <BlurView intensity={40} tint="light" style={styles.feeBreakdown}>
                                <View style={styles.feeHeader}>
                                    <Ionicons name="receipt" size={28} color="#fff" />
                                    <Text style={styles.feeTitle}>Fee Breakdown</Text>
                                </View>

                                <View style={styles.feeRow}>
                                    <Text style={styles.feeLabel}>Subtotal:</Text>
                                    <Text style={styles.feeValue}>R{calculatedFees.subtotal.toFixed(2)}</Text>
                                </View>

                                <View style={styles.feeRow}>
                                    <Text style={styles.feeLabel}>Discount ({calculatedFees.discountRate}%):</Text>
                                    <Text style={styles.feeValueDiscount}>-R{calculatedFees.discountAmount.toFixed(2)}</Text>
                                </View>

                                <View style={styles.divider} />

                                <View style={styles.feeRow}>
                                    <Text style={styles.feeLabel}>Subtotal after discount:</Text>
                                    <Text style={styles.feeValue}>
                                        R{(calculatedFees.subtotal - calculatedFees.discountAmount).toFixed(2)}
                                    </Text>
                                </View>

                                <View style={styles.feeRow}>
                                    <Text style={styles.feeLabel}>VAT ({calculatedFees.vatRate}%):</Text>
                                    <Text style={styles.feeValue}>R{calculatedFees.vatAmount.toFixed(2)}</Text>
                                </View>

                                <View style={styles.divider} />

                                <LinearGradient
                                    colors={['#f093fb', '#f5576c']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.totalContainer}
                                >
                                    <Text style={styles.feeTotalLabel}>Total Amount:</Text>
                                    <Text style={styles.feeTotalValue}>R{calculatedFees.total.toFixed(2)}</Text>
                                </LinearGradient>

                                {calculatedFees.discountRate > 0 && (
                                    <View style={styles.savingsInfo}>
                                        <Ionicons name="pricetag" size={20} color="#43e97b" />
                                        <Text style={styles.savingsText}>
                                            You're saving R{calculatedFees.discountAmount.toFixed(2)}!
                                        </Text>
                                    </View>
                                )}
                            </BlurView>
                        )}
                    </BlurView>
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    gradientBackground: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    headerContainer: {
        alignItems: 'center',
        padding: 30,
        borderRadius: 30,
        marginBottom: 24,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: 'white',
        marginTop: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 8,
        textAlign: 'center',
    },
    glassContainer: {
        borderRadius: 24,
        padding: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    inputSection: {
        marginBottom: 24,
    },
    sectionLabel: {
        fontSize: 18,
        fontWeight: '700',
        color: 'white',
        marginBottom: 16,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 16,
        marginBottom: 12,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    inputIcon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        paddingVertical: 16,
        color: 'white',
        fontSize: 16,
    },
    coursesSection: {
        marginBottom: 20,
    },
    courseSection: {
        marginBottom: 20,
    },
    courseSectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 8,
    },
    courseTypeTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: 'white',
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        padding: 16,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    checkboxContainerSelected: {
        backgroundColor: 'rgba(240, 147, 251, 0.2)',
        borderColor: '#f093fb',
        borderWidth: 2,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 8,
    },
    checkboxContent: {
        flex: 1,
        marginLeft: 12,
    },
    checkboxLabel: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    checkboxPrice: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 14,
        fontWeight: '500',
    },
    selectedCoursesInfo: {
        padding: 12,
        borderRadius: 12,
        marginBottom: 16,
        backgroundColor: 'rgba(67, 233, 123, 0.2)',
        borderWidth: 1,
        borderColor: 'rgba(67, 233, 123, 0.4)',
        alignItems: 'center',
    },
    selectedCoursesText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    calculateButton: {
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 20,
        elevation: 8,
        shadowColor: '#f5576c',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    gradientButton: {
        flexDirection: 'row',
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },
    calculateButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '700',
    },
    feeBreakdown: {
        padding: 20,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    feeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        gap: 12,
    },
    feeTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: 'white',
    },
    feeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    feeLabel: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 16,
        fontWeight: '500',
    },
    feeValue: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    feeValueDiscount: {
        color: '#43e97b',
        fontSize: 16,
        fontWeight: '700',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.3)',
        marginVertical: 12,
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        marginTop: 8,
    },
    feeTotalLabel: {
        color: 'white',
        fontSize: 20,
        fontWeight: '700',
    },
    feeTotalValue: {
        color: 'white',
        fontSize: 24,
        fontWeight: '800',
    },
    savingsInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
        padding: 12,
        backgroundColor: 'rgba(67, 233, 123, 0.2)',
        borderRadius: 12,
        gap: 8,
    },
    savingsText: {
        color: '#43e97b',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default CalculateFeesScreen;