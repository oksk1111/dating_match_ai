import React, { useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

const { width, height } = Dimensions.get('window');

type OnboardingScreenNavigationProp = StackNavigationProp<
    RootStackParamList,
    'Onboarding'
>;

interface Props {
    navigation: OnboardingScreenNavigationProp;
}

const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            title: 'Welcome to TrueMatch AI',
            subtitle: 'Find your perfect match with AI-powered compatibility',
            description: 'Our advanced AI analyzes your personality and preferences to connect you with truly compatible people.',
            image: '💝',
        },
        {
            id: 2,
            title: 'Verified Profiles Only',
            subtitle: 'Real people, real connections',
            description: 'Every profile is verified through our multi-level authentication system. No fake profiles, no catfishing.',
            image: '🛡️',
        },
        {
            id: 3,
            title: 'AI-Powered Matching',
            subtitle: 'Science meets romance',
            description: 'Our AI considers personality traits, values, and communication styles to find your most compatible matches.',
            image: '🧠',
        },
    ];

    const handleNext = () => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            navigation.navigate('Register');
        }
    };

    const handleSkip = () => {
        navigation.navigate('Login');
    };

    return (
        <SafeAreaView style={styles.container}>
            <LinearGradient
                colors={['#FF6B6B', '#4ECDC4']}
                style={styles.gradient}>

                <View style={styles.slideContainer}>
                    <Text style={styles.emoji}>{slides[currentSlide].image}</Text>
                    <Text style={styles.title}>{slides[currentSlide].title}</Text>
                    <Text style={styles.subtitle}>{slides[currentSlide].subtitle}</Text>
                    <Text style={styles.description}>{slides[currentSlide].description}</Text>
                </View>

                <View style={styles.pagination}>
                    {slides.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.paginationDot,
                                index === currentSlide && styles.paginationDotActive,
                            ]}
                        />
                    ))}
                </View>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={styles.skipButton}
                        onPress={handleSkip}>
                        <Text style={styles.skipButtonText}>Already have an account?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.nextButton}
                        onPress={handleNext}>
                        <Text style={styles.nextButtonText}>
                            {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
                        </Text>
                    </TouchableOpacity>
                </View>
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
        paddingVertical: 50,
        justifyContent: 'space-between',
    },
    slideContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    emoji: {
        fontSize: 80,
        marginBottom: 30,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 20,
        opacity: 0.9,
    },
    description: {
        fontSize: 16,
        color: '#FFFFFF',
        textAlign: 'center',
        lineHeight: 24,
        opacity: 0.8,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 30,
    },
    paginationDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        marginHorizontal: 5,
    },
    paginationDotActive: {
        backgroundColor: '#FFFFFF',
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    buttonContainer: {
        marginTop: 20,
    },
    skipButton: {
        paddingVertical: 15,
        alignItems: 'center',
        marginBottom: 15,
    },
    skipButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        opacity: 0.8,
        textDecorationLine: 'underline',
    },
    nextButton: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 25,
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    nextButtonText: {
        color: '#FF6B6B',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default OnboardingScreen;
