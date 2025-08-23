import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    ProgressBarAndroid,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

type PersonalityTestScreenNavigationProp = StackNavigationProp<
    RootStackParamList,
    'PersonalityTest'
>;

interface Props {
    navigation: PersonalityTestScreenNavigationProp;
}

interface Question {
    id: number;
    question: string;
    category: 'openness' | 'conscientiousness' | 'extraversion' | 'agreeableness' | 'neuroticism';
}

const PersonalityTestScreen: React.FC<Props> = ({ navigation }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<{ [key: number]: number }>({});
    const [showResults, setShowResults] = useState(false);

    const questions: Question[] = [
        { id: 1, question: "I enjoy exploring new ideas and concepts", category: 'openness' },
        { id: 2, question: "I am always prepared and organized", category: 'conscientiousness' },
        { id: 3, question: "I feel comfortable around people", category: 'extraversion' },
        { id: 4, question: "I am interested in others' feelings", category: 'agreeableness' },
        { id: 5, question: "I get stressed out easily", category: 'neuroticism' },
        { id: 6, question: "I have a rich imagination", category: 'openness' },
        { id: 7, question: "I pay attention to details", category: 'conscientiousness' },
        { id: 8, question: "I start conversations with strangers", category: 'extraversion' },
        { id: 9, question: "I take time out for others", category: 'agreeableness' },
        { id: 10, question: "I worry about things", category: 'neuroticism' },
        { id: 11, question: "I enjoy abstract thinking", category: 'openness' },
        { id: 12, question: "I complete tasks successfully", category: 'conscientiousness' },
        { id: 13, question: "I make friends easily", category: 'extraversion' },
        { id: 14, question: "I show sympathy for others", category: 'agreeableness' },
        { id: 15, question: "I remain calm under pressure", category: 'neuroticism' },
    ];

    const currentQuestion = questions[currentQuestionIndex];
    const progress = (currentQuestionIndex + 1) / questions.length;

    const handleAnswer = (score: number) => {
        const newAnswers = { ...answers, [currentQuestion.id]: score };
        setAnswers(newAnswers);

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            // Test completed, show results
            setShowResults(true);
        }
    };

    const calculatePersonalityScores = () => {
        const categories = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'];
        const scores: { [key: string]: number } = {};

        categories.forEach(category => {
            const categoryQuestions = questions.filter(q => q.category === category);
            const categoryAnswers = categoryQuestions.map(q => answers[q.id] || 0);
            const average = categoryAnswers.reduce((sum, score) => sum + score, 0) / categoryAnswers.length;
            scores[category] = Math.round((average / 5) * 100);
        });

        return scores;
    };

    const handleContinue = () => {
        navigation.navigate('Verification');
    };

    if (showResults) {
        const scores = calculatePersonalityScores();

        return (
            <SafeAreaView style={styles.container}>
                <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.gradient}>
                    <ScrollView style={styles.resultsContainer} showsVerticalScrollIndicator={false}>
                        <View style={styles.resultsHeader}>
                            <Text style={styles.resultsTitle}>Your Personality Profile</Text>
                            <Text style={styles.resultsSubtitle}>
                                Based on the Big Five personality model
                            </Text>
                        </View>

                        <View style={styles.scoresContainer}>
                            {Object.entries(scores).map(([trait, score]) => (
                                <View key={trait} style={styles.scoreItem}>
                                    <Text style={styles.traitName}>
                                        {trait.charAt(0).toUpperCase() + trait.slice(1)}
                                    </Text>
                                    <View style={styles.scoreBar}>
                                        <View style={[styles.scoreBarFill, { width: `${score}%` }]} />
                                    </View>
                                    <Text style={styles.scoreText}>{score}%</Text>
                                </View>
                            ))}
                        </View>

                        <View style={styles.insightsContainer}>
                            <Text style={styles.insightsTitle}>Your Matches Will Be Based On:</Text>
                            <View style={styles.insightItem}>
                                <Icon name="heart" size={20} color="#FF6B6B" />
                                <Text style={styles.insightText}>Personality compatibility</Text>
                            </View>
                            <View style={styles.insightItem}>
                                <Icon name="chatbubbles" size={20} color="#4ECDC4" />
                                <Text style={styles.insightText}>Communication style alignment</Text>
                            </View>
                            <View style={styles.insightItem}>
                                <Icon name="star" size={20} color="#FFD700" />
                                <Text style={styles.insightText}>Shared values and interests</Text>
                            </View>
                        </View>

                        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                            <Text style={styles.continueButtonText}>Continue to Verification</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </LinearGradient>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <LinearGradient colors={['#FF6B6B', '#4ECDC4']} style={styles.gradient}>
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}>
                        <Icon name="arrow-back" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Personality Test</Text>
                    <View style={styles.placeholder} />
                </View>

                <View style={styles.progressContainer}>
                    <Text style={styles.progressText}>
                        Question {currentQuestionIndex + 1} of {questions.length}
                    </Text>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                    </View>
                </View>

                <View style={styles.questionContainer}>
                    <Text style={styles.questionText}>{currentQuestion.question}</Text>
                    <Text style={styles.instructionText}>
                        Rate how much you agree with this statement
                    </Text>
                </View>

                <View style={styles.answersContainer}>
                    {[
                        { label: 'Strongly Disagree', score: 1 },
                        { label: 'Disagree', score: 2 },
                        { label: 'Neutral', score: 3 },
                        { label: 'Agree', score: 4 },
                        { label: 'Strongly Agree', score: 5 },
                    ].map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.answerButton}
                            onPress={() => handleAnswer(option.score)}>
                            <Text style={styles.answerText}>{option.label}</Text>
                            <Icon name="chevron-forward" size={20} color="#666" />
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        This helps us find your most compatible matches
                    </Text>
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
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    backButton: {
        padding: 10,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    placeholder: {
        width: 44,
    },
    progressContainer: {
        paddingHorizontal: 30,
        paddingVertical: 20,
    },
    progressText: {
        color: '#FFFFFF',
        fontSize: 16,
        marginBottom: 10,
        opacity: 0.9,
    },
    progressBar: {
        height: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 3,
    },
    questionContainer: {
        paddingHorizontal: 30,
        paddingVertical: 30,
        alignItems: 'center',
    },
    questionText: {
        fontSize: 22,
        color: '#FFFFFF',
        textAlign: 'center',
        fontWeight: '600',
        lineHeight: 30,
        marginBottom: 15,
    },
    instructionText: {
        fontSize: 16,
        color: '#FFFFFF',
        opacity: 0.8,
        textAlign: 'center',
    },
    answersContainer: {
        flex: 1,
        paddingHorizontal: 30,
        justifyContent: 'center',
    },
    answerButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        paddingHorizontal: 20,
        paddingVertical: 18,
        borderRadius: 15,
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
    },
    answerText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    footer: {
        paddingHorizontal: 30,
        paddingBottom: 30,
    },
    footerText: {
        color: '#FFFFFF',
        fontSize: 14,
        textAlign: 'center',
        opacity: 0.8,
    },
    // Results styles
    resultsContainer: {
        flex: 1,
    },
    resultsHeader: {
        paddingHorizontal: 30,
        paddingVertical: 30,
        alignItems: 'center',
    },
    resultsTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 10,
    },
    resultsSubtitle: {
        fontSize: 16,
        color: '#FFFFFF',
        opacity: 0.9,
        textAlign: 'center',
    },
    scoresContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        marginHorizontal: 20,
        borderRadius: 20,
        padding: 25,
        marginBottom: 20,
    },
    scoreItem: {
        marginBottom: 20,
    },
    traitName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    scoreBar: {
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 5,
    },
    scoreBarFill: {
        height: '100%',
        backgroundColor: '#FF6B6B',
        borderRadius: 4,
    },
    scoreText: {
        fontSize: 14,
        color: '#666',
        fontWeight: 'bold',
    },
    insightsContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        marginHorizontal: 20,
        borderRadius: 20,
        padding: 25,
        marginBottom: 30,
    },
    insightsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    insightItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    insightText: {
        fontSize: 16,
        color: '#666',
        marginLeft: 15,
    },
    continueButton: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 30,
        paddingVertical: 18,
        borderRadius: 25,
        alignItems: 'center',
        marginBottom: 30,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    continueButtonText: {
        color: '#FF6B6B',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default PersonalityTestScreen;
