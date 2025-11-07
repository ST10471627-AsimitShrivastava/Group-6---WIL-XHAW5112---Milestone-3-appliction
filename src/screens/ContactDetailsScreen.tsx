/*CODE ATTRIBUTION*/
/*TITLE: React and React Native Core Imports*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/getting-started */

/*CODE ATTRIBUTION*/
/*TITLE: Expo LinearGradient for UI Design*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 13.x*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/sdk/linear-gradient/ */

/*CODE ATTRIBUTION*/
/*TITLE: Ionicons - Expo Vector Icons*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 14.x*/
/*AVAILABLE: https://docs.expo.dev/guides/icons/ */

// Importing React core and necessary React Native components for UI rendering
import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Linking,
    TouchableOpacity,
    Dimensions,
    Alert,
    ScrollView,
} from 'react-native';

// Importing Expo LinearGradient for gradient backgrounds and Ionicons for icons
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// Extract screen width to ensure responsive design
const { width } = Dimensions.get('window');

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript Interface for Data Modelling*/
/*AUTHOR: Microsoft*/
/*DATE: 07/11/2025*/
/*VERSION: 5.x*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/interfaces.html */

// Define the structure for each training venue
interface Venue {
    name: string;
    address: string;
    phone: string;
    email: string;
    coordinates: {
        latitude: number;
        longitude: number;
    };
}

/*CODE ATTRIBUTION*/
/*TITLE: Array of Objects for Static Data Representation*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*VERSION: Not Applicable*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array */

// Array containing all training venues with contact details and GPS coordinates
const venues: Venue[] = [
    {
        name: 'Braamfontein Campus',
        address: '123 Juta Street, Braamfontein, Johannesburg, 2001',
        phone: '+27 11 123 4567',
        email: 'braamfontein@empoweringthenation.co.za',
        coordinates: { latitude: -26.1870, longitude: 28.0403 },
    },
    {
        name: 'Sandton Learning Center',
        address: '5 Alice Lane, Sandton, Johannesburg, 2196',
        phone: '+27 11 987 6543',
        email: 'sandton@empoweringthenation.co.za',
        coordinates: { latitude: -26.1091, longitude: 28.0547 },
    },
    {
        name: 'Soweto Training Hub',
        address: '37 Vilakazi Street, Orlando West, Soweto, 1804',
        phone: '+27 11 456 7890',
        email: 'soweto@empoweringthenation.co.za',
        coordinates: { latitude: -26.2133, longitude: 27.9089 },
    },
];

/*CODE ATTRIBUTION*/
/*TITLE: React Native Linking API (Phone, Email, and Maps)*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/linking */

// Functional component for displaying contact information of Empowering the Nation venues
const ContactDetailsScreen: React.FC = () => {

    // Opens Google Maps using venue coordinates
    const openMaps = (venue: Venue) => {
        const { latitude, longitude } = venue.coordinates;
        const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
        Linking.openURL(url).catch(() => Alert.alert('Error', 'Unable to open Maps.'));
    };

    // Opens the phone dialer using venue's phone number
    const openDialer = (phone: string) => {
        Linking.openURL(`tel:${phone}`).catch(() => Alert.alert('Error', 'Unable to open dialer.'));
    };

    // Opens the email app with venue’s email prefilled
    const sendEmail = (email: string) => {
        Linking.openURL(`mailto:${email}`).catch(() => Alert.alert('Error', 'Unable to open email app.'));
    };

    /*CODE ATTRIBUTION*/
    /*TITLE: React Native JSX Return and LinearGradient Layout*/
    /*AUTHOR: Meta Platforms, Inc.*/
    /*DATE: 07/11/2025*/
    /*VERSION: 0.76*/
    /*AVAILABLE: https://reactnative.dev/docs/components-and-apis */

    /*CODE ATTRIBUTION*/
    /*TITLE: React Native ScrollView and TouchableOpacity Usage*/
    /*AUTHOR: Meta Platforms, Inc.*/
    /*DATE: 07/11/2025*/
    /*VERSION: 0.76*/
    /*AVAILABLE: https://reactnative.dev/docs/touchableopacity */

    // Main render section displaying UI components
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#667eea', '#764ba2', '#f093fb']}
                style={styles.gradientBackground}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header section with title and subtitle */}
                    <View style={styles.headerContainer}>
                        <Ionicons name="location" size={36} color="#667eea" />
                        <Text style={styles.headerTitle}>Our Locations</Text>
                        <Text style={styles.headerSubtitle}>Visit us at any of our campuses</Text>
                    </View>

                    {/* Map through each venue and render contact details */}
                    {venues.map((venue, index) => (
                        <View key={index} style={styles.venueCard}>
                            {/* Venue header with icon and name */}
                            <View style={styles.venueHeader}>
                                <View style={styles.iconCircle}>
                                    <Ionicons name="business" size={22} color="#667eea" />
                                </View>
                                <Text style={styles.venueName}>{venue.name}</Text>
                            </View>

                            {/* Section for address, phone, and email */}
                            <View style={styles.contactSection}>
                                <TouchableOpacity
                                    style={styles.contactRow}
                                    onPress={() => openMaps(venue)}
                                    activeOpacity={0.7}
                                >
                                    <View style={styles.contactIcon}>
                                        <Ionicons name="location-outline" size={20} color="#667eea" />
                                    </View>
                                    <View style={styles.contactTextContainer}>
                                        <Text style={styles.contactLabel}>Address</Text>
                                        <Text style={styles.contactText}>{venue.address}</Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
                                </TouchableOpacity>

                                <View style={styles.divider} />

                                <TouchableOpacity
                                    style={styles.contactRow}
                                    onPress={() => openDialer(venue.phone)}
                                    activeOpacity={0.7}
                                >
                                    <View style={styles.contactIcon}>
                                        <Ionicons name="call-outline" size={20} color="#667eea" />
                                    </View>
                                    <View style={styles.contactTextContainer}>
                                        <Text style={styles.contactLabel}>Phone</Text>
                                        <Text style={styles.contactText}>{venue.phone}</Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
                                </TouchableOpacity>

                                <View style={styles.divider} />

                                <TouchableOpacity
                                    style={styles.contactRow}
                                    onPress={() => sendEmail(venue.email)}
                                    activeOpacity={0.7}
                                >
                                    <View style={styles.contactIcon}>
                                        <Ionicons name="mail-outline" size={20} color="#667eea" />
                                    </View>
                                    <View style={styles.contactTextContainer}>
                                        <Text style={styles.contactLabel}>Email</Text>
                                        <Text style={styles.contactText} numberOfLines={1}>
                                            {venue.email}
                                        </Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
                                </TouchableOpacity>
                            </View>

                            {/* Button that opens Google Maps directions */}
                            <TouchableOpacity
                                style={styles.mapButton}
                                onPress={() => openMaps(venue)}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={['#667eea', '#764ba2']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.mapButtonGradient}
                                >
                                    <Ionicons name="navigate" size={18} color="#fff" />
                                    <Text style={styles.mapButtonText}>Get Directions</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    ))}

                    {/* Office hours card section */}
                    <View style={styles.infoCard}>
                        <Ionicons name="time-outline" size={28} color="#667eea" />
                        <Text style={styles.infoTitle}>Office Hours</Text>
                        <Text style={styles.infoText}>Monday - Friday: 8:00 AM - 5:00 PM</Text>
                        <Text style={styles.infoText}>Saturday: 9:00 AM - 1:00 PM</Text>
                        <Text style={styles.infoText}>Sunday: Closed</Text>
                    </View>
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

/*CODE ATTRIBUTION*/
/*TITLE: React Native StyleSheet and Flexbox Layout*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/stylesheet */

// All UI styling for ContactDetailsScreen component
const styles = StyleSheet.create({
    container: { flex: 1 },
    gradientBackground: { flex: 1 },
    scrollContainer: {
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
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#2d3748',
        marginTop: 12,
        textAlign: 'center',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#718096',
        marginTop: 6,
        textAlign: 'center',
    },
    venueCard: {
        marginBottom: 18,
        borderRadius: 20,
        padding: 18,
        backgroundColor: 'rgba(255,255,255,0.95)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    venueHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#edf2f7',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    venueName: {
        fontSize: 20,
        fontWeight: '700',
        color: '#2d3748',
        flex: 1,
    },
    contactSection: { marginBottom: 14 },
    contactRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
    },
    contactIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#edf2f7',
        marginRight: 12,
    },
    contactTextContainer: { flex: 1 },
    contactLabel: {
        fontSize: 11,
        color: '#a0aec0',
        marginBottom: 2,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    contactText: {
        color: '#2d3748',
        fontSize: 14,
        lineHeight: 20,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#e2e8f0',
        marginVertical: 6,
    },
    mapButton: {
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 3,
    },
    mapButtonGradient: {
        flexDirection: 'row',
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    mapButtonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
    },
    infoCard: {
        padding: 22,
        borderRadius: 20,
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.95)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
        marginTop: 8,
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2d3748',
        marginTop: 10,
        marginBottom: 14,
    },
    infoText: {
        color: '#4a5568',
        fontSize: 14,
        marginBottom: 6,
        textAlign: 'center',
    },
});

/*CODE ATTRIBUTION*/
/*TITLE: React Native Export Default Syntax*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/exporting-and-importing */

// Exports the ContactDetailsScreen component as the default export for use in navigation
export default ContactDetailsScreen;
