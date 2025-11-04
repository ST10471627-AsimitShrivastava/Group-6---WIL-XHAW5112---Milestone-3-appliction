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
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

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

const ContactDetailsScreen: React.FC = () => {
    const openMaps = (venue: Venue) => {
        const { latitude, longitude } = venue.coordinates;
        const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
        Linking.openURL(url).catch(() => Alert.alert('Error', 'Unable to open Maps.'));
    };

    const openDialer = (phone: string) => {
        Linking.openURL(`tel:${phone}`).catch(() => Alert.alert('Error', 'Unable to open dialer.'));
    };

    const sendEmail = (email: string) => {
        Linking.openURL(`mailto:${email}`).catch(() => Alert.alert('Error', 'Unable to open email app.'));
    };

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
                    <BlurView intensity={20} tint="light" style={styles.headerContainer}>
                        <Ionicons name="location" size={40} color="#fff" />
                        <Text style={styles.headerTitle}>Our Locations</Text>
                        <Text style={styles.headerSubtitle}>Visit us at any of our campuses</Text>
                    </BlurView>

                    {venues.map((venue, index) => (
                        <BlurView
                            key={index}
                            intensity={30}
                            tint="light"
                            style={styles.venueCard}
                        >
                            <LinearGradient
                                colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.05)']}
                                style={styles.cardGradient}
                            >
                                <View style={styles.venueHeader}>
                                    <View style={styles.iconCircle}>
                                        <Ionicons name="business" size={24} color="#fff" />
                                    </View>
                                    <Text style={styles.venueName}>{venue.name}</Text>
                                </View>

                                <View style={styles.contactSection}>
                                    <TouchableOpacity
                                        style={styles.contactRow}
                                        onPress={() => openMaps(venue)}
                                        activeOpacity={0.7}
                                    >
                                        <BlurView intensity={40} tint="light" style={styles.contactIcon}>
                                            <Ionicons name="location-outline" size={22} color="#fff" />
                                        </BlurView>
                                        <View style={styles.contactTextContainer}>
                                            <Text style={styles.contactLabel}>Address</Text>
                                            <Text style={styles.contactText}>{venue.address}</Text>
                                        </View>
                                        <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.6)" />
                                    </TouchableOpacity>

                                    <View style={styles.divider} />

                                    <TouchableOpacity
                                        style={styles.contactRow}
                                        onPress={() => openDialer(venue.phone)}
                                        activeOpacity={0.7}
                                    >
                                        <BlurView intensity={40} tint="light" style={styles.contactIcon}>
                                            <Ionicons name="call-outline" size={22} color="#fff" />
                                        </BlurView>
                                        <View style={styles.contactTextContainer}>
                                            <Text style={styles.contactLabel}>Phone</Text>
                                            <Text style={styles.contactText}>{venue.phone}</Text>
                                        </View>
                                        <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.6)" />
                                    </TouchableOpacity>

                                    <View style={styles.divider} />

                                    <TouchableOpacity
                                        style={styles.contactRow}
                                        onPress={() => sendEmail(venue.email)}
                                        activeOpacity={0.7}
                                    >
                                        <BlurView intensity={40} tint="light" style={styles.contactIcon}>
                                            <Ionicons name="mail-outline" size={22} color="#fff" />
                                        </BlurView>
                                        <View style={styles.contactTextContainer}>
                                            <Text style={styles.contactLabel}>Email</Text>
                                            <Text style={styles.contactText} numberOfLines={1}>
                                                {venue.email}
                                            </Text>
                                        </View>
                                        <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.6)" />
                                    </TouchableOpacity>
                                </View>

                                <TouchableOpacity
                                    style={styles.mapButton}
                                    onPress={() => openMaps(venue)}
                                    activeOpacity={0.8}
                                >
                                    <LinearGradient
                                        colors={['#f093fb', '#f5576c']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.mapButtonGradient}
                                    >
                                        <Ionicons name="navigate" size={20} color="#fff" />
                                        <Text style={styles.mapButtonText}>Get Directions</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </LinearGradient>
                        </BlurView>
                    ))}

                    <BlurView intensity={30} tint="light" style={styles.infoCard}>
                        <Ionicons name="time-outline" size={32} color="#fff" />
                        <Text style={styles.infoTitle}>Office Hours</Text>
                        <Text style={styles.infoText}>Monday - Friday: 8:00 AM - 5:00 PM</Text>
                        <Text style={styles.infoText}>Saturday: 9:00 AM - 1:00 PM</Text>
                        <Text style={styles.infoText}>Sunday: Closed</Text>
                    </BlurView>
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradientBackground: {
        flex: 1,
    },
    scrollContainer: {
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
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        marginTop: 12,
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    headerSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 8,
        textAlign: 'center',
    },
    venueCard: {
        marginBottom: 20,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    cardGradient: {
        padding: 20,
    },
    venueHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    iconCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    venueName: {
        fontSize: 22,
        fontWeight: '700',
        color: '#fff',
        flex: 1,
    },
    contactSection: {
        marginBottom: 16,
    },
    contactRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },
    contactIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        marginRight: 12,
    },
    contactTextContainer: {
        flex: 1,
    },
    contactLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: 2,
        fontWeight: '600',
    },
    contactText: {
        color: '#fff',
        fontSize: 15,
        lineHeight: 20,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginVertical: 8,
    },
    mapButton: {
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: '#f5576c',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    mapButtonGradient: {
        flexDirection: 'row',
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    mapButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    infoCard: {
        padding: 24,
        borderRadius: 24,
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        marginTop: 8,
    },
    infoTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        marginTop: 12,
        marginBottom: 16,
    },
    infoText: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 15,
        marginBottom: 8,
        textAlign: 'center',
    },
});

export default ContactDetailsScreen;