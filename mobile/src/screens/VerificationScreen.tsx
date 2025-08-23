import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const VerificationScreen: React.FC = () => {
    const handleVerification = (type: string) => {
        Alert.alert('Verification', `${type} verification will be implemented`);
    };

    return (
        <SafeAreaView style={styles.container}>
            <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.gradient}>
                <View style={styles.header}>
                    <Text style={styles.title}>Verify Your Identity</Text>
                    <Text style={styles.subtitle}>
                        Choose your verification level to build trust and get better matches
                    </Text>
                </View>

                <View style={styles.optionsContainer}>
                    <TouchableOpacity
                        style={styles.optionCard}
                        onPress={() => handleVerification('Basic')}>
                        <View style={styles.optionIcon}>
                            <Icon name="shield-checkmark" size={30} color="#4ECDC4" />
                        </View>
                        <View style={styles.optionContent}>
                            <Text style={styles.optionTitle}>Basic Verification</Text>
                            <Text style={styles.optionDescription}>
                                Phone number + Photo verification
                            </Text>
                        </View>
                        <Icon name="chevron-forward" size={20} color="#666" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.optionCard}
                        onPress={() => handleVerification('Standard')}>
                        <View style={styles.optionIcon}>
                            <Icon name="school" size={30} color="#FF6B6B" />
                        </View>
                        <View style={styles.optionContent}>
                            <Text style={styles.optionTitle}>Standard Verification</Text>
                            <Text style={styles.optionDescription}>
                                Basic + Education/Work verification
                            </Text>
                        </View>
                        <Icon name="chevron-forward" size={20} color="#666" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.optionCard}
                        onPress={() => handleVerification('Full')}>
                        <View style={styles.optionIcon}>
                            <Icon name="ribbon" size={30} color="#FFD700" />
                        </View>
                        <View style={styles.optionContent}>
                            <Text style={styles.optionTitle}>Full Verification</Text>
                            <Text style={styles.optionDescription}>
                                All verifications + Identity document
                            </Text>
                        </View>
                        <Icon name="chevron-forward" size={20} color="#666" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.skipButton}>
                    <Text style={styles.skipButtonText}>Skip for now</Text>
                </TouchableOpacity>
            </LinearGradient>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        flex: 1,
        paddingHorizontal: 30,
        paddingTop: 50,
    },
    header: {
        alignItems: 'center',
        marginBottom: 50,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 15,
    },
    subtitle: {
        fontSize: 16,
        color: '#FFFFFF',
        textAlign: 'center',
        opacity: 0.9,
        lineHeight: 24,
    },
    optionsContainer: {
        flex: 1,
    },
    optionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 20,
        marginBottom: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    optionIcon: {
        marginRight: 15,
    },
    optionContent: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    optionDescription: {
        fontSize: 14,
        color: '#666',
    },
    skipButton: {
        alignItems: 'center',
        paddingVertical: 20,
        marginBottom: 30,
    },
    skipButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        textDecorationLine: 'underline',
        opacity: 0.8,
    },
});

export default VerificationScreen;
