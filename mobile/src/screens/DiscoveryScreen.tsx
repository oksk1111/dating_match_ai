import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    Image,
    PanResponder,
    Animated,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { User } from '../types';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const CARD_WIDTH = screenWidth * 0.9;
const CARD_HEIGHT = screenHeight * 0.7;

const DiscoveryScreen: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardPosition] = useState(new Animated.ValueXY());
    const [loading, setLoading] = useState(true);

    // Mock data for demo
    const mockUsers: User[] = [
        {
            id: '1',
            name: 'Emma Johnson',
            age: 26,
            bio: 'Love hiking, coffee, and deep conversations. Looking for something genuine.',
            photos: ['https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400'],
            verified: true,
            verificationLevel: 'Full',
            location: {
                latitude: 37.7749,
                longitude: -122.4194,
                city: 'San Francisco',
            },
            preferences: {
                ageRange: [24, 35],
                distance: 50,
                interests: ['hiking', 'coffee', 'reading'],
            },
            personalityProfile: {
                bigFive: {
                    openness: 0.8,
                    conscientiousness: 0.7,
                    extraversion: 0.6,
                    agreeableness: 0.9,
                    neuroticism: 0.3,
                },
                attachmentStyle: 'Secure',
                communicationStyle: 'Supportive',
                compatibilityScore: 92,
            },
        },
        {
            id: '2',
            name: 'Alex Chen',
            age: 29,
            bio: 'Tech enthusiast, rock climber, and foodie. Always up for an adventure!',
            photos: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'],
            verified: true,
            verificationLevel: 'Standard',
            location: {
                latitude: 37.7749,
                longitude: -122.4194,
                city: 'San Francisco',
            },
            preferences: {
                ageRange: [25, 32],
                distance: 30,
                interests: ['technology', 'climbing', 'food'],
            },
            personalityProfile: {
                bigFive: {
                    openness: 0.9,
                    conscientiousness: 0.8,
                    extraversion: 0.7,
                    agreeableness: 0.8,
                    neuroticism: 0.2,
                },
                attachmentStyle: 'Secure',
                communicationStyle: 'Direct',
                compatibilityScore: 87,
            },
        },
    ];

    useEffect(() => {
        // Load users
        setTimeout(() => {
            setUsers(mockUsers);
            setLoading(false);
        }, 1000);
    }, []);

    const resetCardPosition = () => {
        cardPosition.setValue({ x: 0, y: 0 });
    };

    const handleSwipeComplete = (direction: 'left' | 'right') => {
        const user = users[currentIndex];

        if (direction === 'right') {
            // Liked
            Alert.alert('Match!', `You liked ${user.name}`);
        } else {
            // Passed
            console.log(`Passed on ${user.name}`);
        }

        // Move to next card
        setCurrentIndex(prev => prev + 1);
        resetCardPosition();
    };

    const panResponder = PanResponder.create({
        onMoveShouldSetPanResponder: () => true,
        onPanResponderMove: (evt, gestureState) => {
            cardPosition.setValue({ x: gestureState.dx, y: gestureState.dy });
        },
        onPanResponderRelease: (evt, gestureState) => {
            const { dx, dy } = gestureState;
            const swipeThreshold = screenWidth * 0.3;

            if (Math.abs(dx) > swipeThreshold) {
                const direction = dx > 0 ? 'right' : 'left';
                const toX = dx > 0 ? screenWidth : -screenWidth;

                Animated.timing(cardPosition, {
                    toValue: { x: toX, y: dy },
                    duration: 300,
                    useNativeDriver: false,
                }).start(() => {
                    handleSwipeComplete(direction);
                });
            } else {
                // Return to center
                Animated.spring(cardPosition, {
                    toValue: { x: 0, y: 0 },
                    useNativeDriver: false,
                }).start();
            }
        },
    });

    const handleLike = () => {
        Animated.timing(cardPosition, {
            toValue: { x: screenWidth, y: 0 },
            duration: 300,
            useNativeDriver: false,
        }).start(() => {
            handleSwipeComplete('right');
        });
    };

    const handlePass = () => {
        Animated.timing(cardPosition, {
            toValue: { x: -screenWidth, y: 0 },
            duration: 300,
            useNativeDriver: false,
        }).start(() => {
            handleSwipeComplete('left');
        });
    };

    const handleSuperLike = () => {
        Alert.alert('Super Like!', `You super liked ${users[currentIndex]?.name}`);
        Animated.timing(cardPosition, {
            toValue: { x: 0, y: -screenHeight },
            duration: 300,
            useNativeDriver: false,
        }).start(() => {
            handleSwipeComplete('right');
        });
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Finding your matches...</Text>
                </View>
            </SafeAreaView>
        );
    }

    if (currentIndex >= users.length) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.noMoreCardsContainer}>
                    <Text style={styles.noMoreCardsText}>🎉</Text>
                    <Text style={styles.noMoreCardsTitle}>You're all caught up!</Text>
                    <Text style={styles.noMoreCardsSubtitle}>
                        Check back later for new potential matches
                    </Text>
                    <TouchableOpacity style={styles.refreshButton}>
                        <Text style={styles.refreshButtonText}>Refresh</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    const currentUser = users[currentIndex];
    const cardRotation = cardPosition.x.interpolate({
        inputRange: [-screenWidth, 0, screenWidth],
        outputRange: ['-15deg', '0deg', '15deg'],
        extrapolate: 'clamp',
    });

    const likeOpacity = cardPosition.x.interpolate({
        inputRange: [0, screenWidth * 0.3],
        outputRange: [0, 1],
        extrapolate: 'clamp',
    });

    const passOpacity = cardPosition.x.interpolate({
        inputRange: [-screenWidth * 0.3, 0],
        outputRange: [1, 0],
        extrapolate: 'clamp',
    });

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>TrueMatch AI</Text>
                <TouchableOpacity style={styles.filterButton}>
                    <Icon name="options-outline" size={24} color="#FF6B6B" />
                </TouchableOpacity>
            </View>

            <View style={styles.cardContainer}>
                {/* Next card preview */}
                {currentIndex + 1 < users.length && (
                    <View style={[styles.card, styles.nextCard]}>
                        <Image
                            source={{ uri: users[currentIndex + 1].photos[0] }}
                            style={styles.cardImage}
                            resizeMode="cover"
                        />
                    </View>
                )}

                {/* Current card */}
                <Animated.View
                    {...panResponder.panHandlers}
                    style={[
                        styles.card,
                        {
                            transform: [
                                { translateX: cardPosition.x },
                                { translateY: cardPosition.y },
                                { rotate: cardRotation },
                            ],
                        },
                    ]}>

                    <Image
                        source={{ uri: currentUser.photos[0] }}
                        style={styles.cardImage}
                        resizeMode="cover"
                    />

                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.7)']}
                        style={styles.cardGradient}>

                        <View style={styles.cardInfo}>
                            <View style={styles.nameRow}>
                                <Text style={styles.cardName}>{currentUser.name}, {currentUser.age}</Text>
                                {currentUser.verified && (
                                    <Icon name="checkmark-circle" size={20} color="#4ECDC4" />
                                )}
                            </View>

                            <Text style={styles.cardBio}>{currentUser.bio}</Text>

                            {currentUser.personalityProfile && (
                                <View style={styles.compatibilityContainer}>
                                    <Text style={styles.compatibilityText}>
                                        {currentUser.personalityProfile.compatibilityScore}% Compatible
                                    </Text>
                                    <View style={styles.compatibilityBar}>
                                        <View
                                            style={[
                                                styles.compatibilityFill,
                                                { width: `${currentUser.personalityProfile.compatibilityScore}%` }
                                            ]}
                                        />
                                    </View>
                                </View>
                            )}

                            <View style={styles.tagsContainer}>
                                <View style={styles.tag}>
                                    <Text style={styles.tagText}>{currentUser.verificationLevel} Verified</Text>
                                </View>
                                <View style={styles.tag}>
                                    <Text style={styles.tagText}>{currentUser.location.city}</Text>
                                </View>
                            </View>
                        </View>
                    </LinearGradient>

                    {/* Swipe indicators */}
                    <Animated.View style={[styles.likeIndicator, { opacity: likeOpacity }]}>
                        <Text style={styles.likeText}>LIKE</Text>
                    </Animated.View>

                    <Animated.View style={[styles.passIndicator, { opacity: passOpacity }]}>
                        <Text style={styles.passText}>PASS</Text>
                    </Animated.View>
                </Animated.View>
            </View>

            <View style={styles.actionButtons}>
                <TouchableOpacity style={styles.passButton} onPress={handlePass}>
                    <Icon name="close" size={30} color="#FF6B6B" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.superLikeButton} onPress={handleSuperLike}>
                    <Icon name="star" size={24} color="#FFD700" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.likeButton} onPress={handleLike}>
                    <Icon name="heart" size={30} color="#4ECDC4" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F8',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        fontSize: 18,
        color: '#666',
        marginTop: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    filterButton: {
        padding: 10,
    },
    cardContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    card: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.36,
        shadowRadius: 6.68,
        position: 'absolute',
    },
    nextCard: {
        transform: [{ scale: 0.95 }],
        opacity: 0.8,
    },
    cardImage: {
        width: '100%',
        height: '100%',
        borderRadius: 20,
    },
    cardGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '50%',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        justifyContent: 'flex-end',
    },
    cardInfo: {
        padding: 20,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    cardName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginRight: 10,
    },
    cardBio: {
        fontSize: 16,
        color: '#FFFFFF',
        marginBottom: 15,
        lineHeight: 22,
    },
    compatibilityContainer: {
        marginBottom: 15,
    },
    compatibilityText: {
        fontSize: 14,
        color: '#4ECDC4',
        fontWeight: 'bold',
        marginBottom: 5,
    },
    compatibilityBar: {
        height: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 2,
        overflow: 'hidden',
    },
    compatibilityFill: {
        height: '100%',
        backgroundColor: '#4ECDC4',
        borderRadius: 2,
    },
    tagsContainer: {
        flexDirection: 'row',
    },
    tag: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 15,
        marginRight: 10,
    },
    tagText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '500',
    },
    likeIndicator: {
        position: 'absolute',
        top: 50,
        right: 20,
        backgroundColor: '#4ECDC4',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 10,
        transform: [{ rotate: '15deg' }],
    },
    likeText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    passIndicator: {
        position: 'absolute',
        top: 50,
        left: 20,
        backgroundColor: '#FF6B6B',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 10,
        transform: [{ rotate: '-15deg' }],
    },
    passText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingBottom: 30,
    },
    passButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        marginHorizontal: 20,
    },
    superLikeButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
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
    likeButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        marginHorizontal: 20,
    },
    noMoreCardsContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    noMoreCardsText: {
        fontSize: 60,
        marginBottom: 20,
    },
    noMoreCardsTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    noMoreCardsSubtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
    },
    refreshButton: {
        backgroundColor: '#FF6B6B',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 25,
    },
    refreshButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default DiscoveryScreen;
