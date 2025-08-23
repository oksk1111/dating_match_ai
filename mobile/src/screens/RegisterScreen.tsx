import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

type RegisterScreenNavigationProp = StackNavigationProp<
    RootStackParamList,
    'Register'
>;

interface Props {
    navigation: RegisterScreenNavigationProp;
}

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phoneNumber: '',
        birthDate: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [agreeToTerms, setAgreeToTerms] = useState(false);

    const updateFormData = (key: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [key]: value,
        }));
    };

    const validateForm = () => {
        const { firstName, lastName, email, password, confirmPassword, phoneNumber } = formData;

        if (!firstName || !lastName || !email || !password || !confirmPassword || !phoneNumber) {
            Alert.alert('Error', 'Please fill in all required fields');
            return false;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return false;
        }

        if (password.length < 8) {
            Alert.alert('Error', 'Password must be at least 8 characters long');
            return false;
        }

        if (!agreeToTerms) {
            Alert.alert('Error', 'Please agree to Terms & Conditions');
            return false;
        }

        return true;
    };

    const handleRegister = async () => {
        if (!validateForm()) return;

        setLoading(true);

        // TODO: Implement actual registration logic
        setTimeout(() => {
            setLoading(false);
            navigation.navigate('PersonalityTest');
        }, 1000);
    };

    const handleSocialRegister = (provider: string) => {
        Alert.alert('Social Registration', `${provider} registration will be implemented`);
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

                <LinearGradient
                    colors={['#FF6B6B', '#4ECDC4']}
                    style={styles.gradient}>

                    <View style={styles.header}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => navigation.goBack()}>
                            <Icon name="arrow-back" size={24} color="#FFFFFF" />
                        </TouchableOpacity>
                        <Text style={styles.title}>Create Account</Text>
                        <Text style={styles.subtitle}>Join TrueMatch AI today</Text>
                    </View>

                    <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
                        <View style={styles.formContent}>
                            <View style={styles.nameRow}>
                                <View style={[styles.inputContainer, { flex: 1, marginRight: 10 }]}>
                                    <Icon name="person-outline" size={20} color="#666" style={styles.inputIcon} />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="First Name"
                                        placeholderTextColor="#666"
                                        value={formData.firstName}
                                        onChangeText={(value) => updateFormData('firstName', value)}
                                        autoCapitalize="words"
                                    />
                                </View>

                                <View style={[styles.inputContainer, { flex: 1, marginLeft: 10 }]}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Last Name"
                                        placeholderTextColor="#666"
                                        value={formData.lastName}
                                        onChangeText={(value) => updateFormData('lastName', value)}
                                        autoCapitalize="words"
                                    />
                                </View>
                            </View>

                            <View style={styles.inputContainer}>
                                <Icon name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Email address"
                                    placeholderTextColor="#666"
                                    value={formData.email}
                                    onChangeText={(value) => updateFormData('email', value)}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                />
                            </View>

                            <View style={styles.inputContainer}>
                                <Icon name="call-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Phone Number"
                                    placeholderTextColor="#666"
                                    value={formData.phoneNumber}
                                    onChangeText={(value) => updateFormData('phoneNumber', value)}
                                    keyboardType="phone-pad"
                                />
                            </View>

                            <View style={styles.inputContainer}>
                                <Icon name="calendar-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Birth Date (MM/DD/YYYY)"
                                    placeholderTextColor="#666"
                                    value={formData.birthDate}
                                    onChangeText={(value) => updateFormData('birthDate', value)}
                                />
                            </View>

                            <View style={styles.inputContainer}>
                                <Icon name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={[styles.input, { flex: 1 }]}
                                    placeholder="Password"
                                    placeholderTextColor="#666"
                                    value={formData.password}
                                    onChangeText={(value) => updateFormData('password', value)}
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                />
                                <TouchableOpacity
                                    onPress={() => setShowPassword(!showPassword)}
                                    style={styles.eyeIcon}>
                                    <Icon
                                        name={showPassword ? "eye-outline" : "eye-off-outline"}
                                        size={20}
                                        color="#666"
                                    />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.inputContainer}>
                                <Icon name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={[styles.input, { flex: 1 }]}
                                    placeholder="Confirm Password"
                                    placeholderTextColor="#666"
                                    value={formData.confirmPassword}
                                    onChangeText={(value) => updateFormData('confirmPassword', value)}
                                    secureTextEntry={!showConfirmPassword}
                                    autoCapitalize="none"
                                />
                                <TouchableOpacity
                                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                    style={styles.eyeIcon}>
                                    <Icon
                                        name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
                                        size={20}
                                        color="#666"
                                    />
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                style={styles.termsContainer}
                                onPress={() => setAgreeToTerms(!agreeToTerms)}>
                                <Icon
                                    name={agreeToTerms ? "checkbox" : "checkbox-outline"}
                                    size={20}
                                    color="#FF6B6B"
                                />
                                <Text style={styles.termsText}>
                                    I agree to the Terms & Conditions and Privacy Policy
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.registerButton, loading && styles.registerButtonDisabled]}
                                onPress={handleRegister}
                                disabled={loading}>
                                <Text style={styles.registerButtonText}>
                                    {loading ? 'Creating Account...' : 'Create Account'}
                                </Text>
                            </TouchableOpacity>

                            <View style={styles.divider}>
                                <View style={styles.dividerLine} />
                                <Text style={styles.dividerText}>Or sign up with</Text>
                                <View style={styles.dividerLine} />
                            </View>

                            <View style={styles.socialButtonsContainer}>
                                <TouchableOpacity
                                    style={styles.socialButton}
                                    onPress={() => handleSocialRegister('Google')}>
                                    <Text style={styles.socialButtonText}>G</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.socialButton}
                                    onPress={() => handleSocialRegister('Facebook')}>
                                    <Text style={styles.socialButtonText}>f</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.socialButton}
                                    onPress={() => handleSocialRegister('Apple')}>
                                    <Text style={styles.socialButtonText}>🍎</Text>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                style={styles.signInLink}
                                onPress={() => navigation.navigate('Login')}>
                                <Text style={styles.signInLinkText}>
                                    Already have an account? <Text style={styles.signInLinkTextBold}>Sign In</Text>
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </LinearGradient>
            </KeyboardAvoidingView>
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
        paddingHorizontal: 30,
        paddingTop: 20,
        paddingBottom: 30,
    },
    backButton: {
        alignSelf: 'flex-start',
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: '#FFFFFF',
        opacity: 0.8,
    },
    formContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
    },
    formContent: {
        paddingHorizontal: 30,
        paddingTop: 30,
        paddingBottom: 50,
    },
    nameRow: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 15,
        paddingHorizontal: 15,
        paddingVertical: 15,
        marginBottom: 20,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    eyeIcon: {
        padding: 5,
    },
    termsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    termsText: {
        flex: 1,
        marginLeft: 10,
        fontSize: 14,
        color: '#666',
    },
    registerButton: {
        backgroundColor: '#FF6B6B',
        borderRadius: 25,
        paddingVertical: 15,
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        marginBottom: 30,
    },
    registerButtonDisabled: {
        backgroundColor: '#FFB3B3',
    },
    registerButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#E0E0E0',
    },
    dividerText: {
        marginHorizontal: 15,
        color: '#666',
        fontSize: 14,
    },
    socialButtonsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 30,
    },
    socialButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
    },
    socialButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    signInLink: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    signInLinkText: {
        color: '#666',
        fontSize: 16,
    },
    signInLinkTextBold: {
        color: '#FF6B6B',
        fontWeight: 'bold',
    },
});

export default RegisterScreen;
