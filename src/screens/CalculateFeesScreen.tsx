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
import Checkbox from 'expo-checkbox';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface Course {
    id: string;
    name: string;
    type: 'six-month' | 'six-week';
    fee: number;
    duration: string;
}

const sixMonthCourses: Course[] = [
    { id: '1', name: 'First Aid', type: 'six-month', fee: 1500, duration: '6 months' },
    { id: '2', name: 'Sewing', type: 'six-month', fee: 1500, duration: '6 months' },
    { id: '3', name: 'Landscaping', type: 'six-month', fee: 1500, duration: '6 months' },
    { id: '4', name: 'Life Skills', type: 'six-month', fee: 1500, duration: '6 months' },
];

const sixWeekCourses: Course[] = [
    { id: '5', name: 'Child Minding', type: 'six-week', fee: 750, duration: '6 weeks' },
    { id: '6', name: 'Cooking', type: 'six-week', fee: 750, duration: '6 weeks' },
    { id: '7', name: 'Garden Maintenance', type: 'six-week', fee: 750, duration: '6 weeks' },
];

const allCourses = [...sixMonthCourses, ...sixWeekCourses];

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
                    size={22}
                    color="#667eea"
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
                    style={[
                        styles.checkboxContainer,
                        selectedCourses.some((c) => c.id === course.id) && styles.checkboxContainerSelected,
                    ]}
                >
                    <Checkbox
                        value={selectedCourses.some((c) => c.id === course.id)}
                        onValueChange={() => toggleCourseSelection(course)}
                        color={selectedCourses.some((c) => c.id === course.id) ? '#667eea' : '#cbd5e0'}
                        style={styles.checkbox}
                    />
                    <View style={styles.checkboxContent}>
                        <Text style={styles.checkboxLabel}>{course.name}</Text>
                        <Text style={styles.checkboxPrice}>R{course.fee}</Text>
                    </View>
                    {selectedCourses.some((c) => c.id === course.id) && (
                        <Ionicons name="checkmark-circle" size={24} color="#667eea" />
                    )}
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
                    <View style={styles.headerContainer}>
                        <Ionicons name="calculator" size={36} color="#667eea" />
                        <Text style={styles.title}>Calculate Course Fees</Text>
                        <Text style={styles.subtitle}>Get your personalized quote</Text>
                    </View>

                    <View style={styles.glassContainer}>
                        <View style={styles.inputSection}>
                            <Text style={styles.sectionLabel}>
                                <Ionicons name="person-outline" size={16} color="#4a5568" /> Your Details
                            </Text>

                            <View style={styles.inputWrapper}>
                                <Ionicons name="person" size={20} color="#a0aec0" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Full Name"
                                    placeholderTextColor="#cbd5e0"
                                    value={name}
                                    onChangeText={setName}
                                />
                            </View>

                            <View style={styles.inputWrapper}>
                                <Ionicons name="call" size={20} color="#a0aec0" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Phone Number"
                                    placeholderTextColor="#cbd5e0"
                                    keyboardType="phone-pad"
                                    value={phone}
                                    onChangeText={setPhone}
                                />
                            </View>

                            <View style={styles.inputWrapper}>
                                <Ionicons name="mail" size={20} color="#a0aec0" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Email Address"
                                    placeholderTextColor="#cbd5e0"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    value={email}
                                    onChangeText={setEmail}
                                />
                            </View>
                        </View>

                        <View style={styles.coursesSection}>
                            <Text style={styles.sectionLabel}>
                                <Ionicons name="list-outline" size={16} color="#4a5568" /> Select Courses
                            </Text>
                            {renderCourseCheckboxes(sixMonthCourses, 'six-month')}
                            {renderCourseCheckboxes(sixWeekCourses, 'six-week')}
                        </View>

                        {selectedCourses.length > 0 && (
                            <View style={styles.selectedCoursesInfo}>
                                <Text style={styles.selectedCoursesText}>
                                    {selectedCourses.length} course{selectedCourses.length > 1 ? 's' : ''} selected
                                </Text>
                            </View>
                        )}

                        <TouchableOpacity
                            style={styles.calculateButton}
                            onPress={calculateFees}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={['#667eea', '#764ba2']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.gradientButton}
                            >
                                <Ionicons name="calculator" size={22} color="#fff" />
                                <Text style={styles.calculateButtonText}>Calculate Total</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        {calculatedFees && (
                            <View style={styles.feeBreakdown}>
                                <View style={styles.feeHeader}>
                                    <Ionicons name="receipt" size={26} color="#667eea" />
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
                                    colors={['#667eea', '#764ba2']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.totalContainer}
                                >
                                    <Text style={styles.feeTotalLabel}>Total Amount:</Text>
                                    <Text style={styles.feeTotalValue}>R{calculatedFees.total.toFixed(2)}</Text>
                                </LinearGradient>

                                {calculatedFees.discountRate > 0 && (
                                    <View style={styles.savingsInfo}>
                                        <Ionicons name="pricetag" size={18} color="#48bb78" />
                                        <Text style={styles.savingsText}>
                                            You're saving R{calculatedFees.discountAmount.toFixed(2)}!
                                        </Text>
                                    </View>
                                )}
                            </View>
                        )}
                    </View>
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    gradientBackground: { flex: 1 },
    scrollContainer: {
        flexGrow: 1,
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    headerContainer: {
        alignItems: 'center',
        padding: 24,
        borderRadius: 24,
        marginBottom: 20,
        backgroundColor: 'rgba(255,255,255,0.95)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: '#2d3748',
        marginTop: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: '#718096',
        marginTop: 6,
        textAlign: 'center',
    },
    glassContainer: {
        borderRadius: 24,
        padding: 20,
        backgroundColor: 'rgba(255,255,255,0.95)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    inputSection: { marginBottom: 24 },
    sectionLabel: {
        fontSize: 16,
        fontWeight: '700',
        color: '#2d3748',
        marginBottom: 14,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f7fafc',
        borderRadius: 12,
        marginBottom: 12,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    inputIcon: { marginRight: 10 },
    input: {
        flex: 1,
        paddingVertical: 14,
        color: '#2d3748',
        fontSize: 15,
    },
    coursesSection: { marginBottom: 20 },
    courseSection: { marginBottom: 20 },
    courseSectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 8,
    },
    courseTypeTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#2d3748',
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        padding: 14,
        borderRadius: 12,
        backgroundColor: '#f7fafc',
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    checkboxContainerSelected: {
        backgroundColor: '#edf2f7',
        borderColor: '#667eea',
        borderWidth: 2,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 6,
    },
    checkboxContent: {
        flex: 1,
        marginLeft: 12,
    },
    checkboxLabel: {
        color: '#2d3748',
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 3,
    },
    checkboxPrice: {
        color: '#718096',
        fontSize: 13,
        fontWeight: '500',
    },
    selectedCoursesInfo: {
        padding: 10,
        borderRadius: 10,
        marginBottom: 14,
        backgroundColor: '#e6fffa',
        borderWidth: 1,
        borderColor: '#81e6d9',
        alignItems: 'center',
    },
    selectedCoursesText: {
        color: '#234e52',
        fontSize: 13,
        fontWeight: '600',
    },
    calculateButton: {
        borderRadius: 14,
        overflow: 'hidden',
        marginBottom: 20,
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    gradientButton: {
        flexDirection: 'row',
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    calculateButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '700',
    },
    feeBreakdown: {
        padding: 18,
        borderRadius: 16,
        backgroundColor: '#f7fafc',
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    feeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 18,
        gap: 10,
    },
    feeTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#2d3748',
    },
    feeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    feeLabel: {
        color: '#4a5568',
        fontSize: 14,
        fontWeight: '500',
    },
    feeValue: {
        color: '#2d3748',
        fontSize: 15,
        fontWeight: '600',
    },
    feeValueDiscount: {
        color: '#48bb78',
        fontSize: 15,
        fontWeight: '700',
    },
    divider: {
        height: 1,
        backgroundColor: '#e2e8f0',
        marginVertical: 10,
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 14,
        borderRadius: 12,
        marginTop: 8,
    },
    feeTotalLabel: {
        color: 'white',
        fontSize: 18,
        fontWeight: '700',
    },
    feeTotalValue: {
        color: 'white',
        fontSize: 22,
        fontWeight: '800',
    },
    savingsInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 14,
        padding: 10,
        backgroundColor: '#e6fffa',
        borderRadius: 10,
        gap: 6,
    },
    savingsText: {
        color: '#234e52',
        fontSize: 14,
        fontWeight: '700',
    },
});

export default CalculateFeesScreen;