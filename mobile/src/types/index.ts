export interface User {
    id: string;
    name: string;
    age: number;
    bio: string;
    photos: string[];
    verified: boolean;
    verificationLevel: 'Light' | 'Standard' | 'Full';
    location: {
        latitude: number;
        longitude: number;
        city: string;
    };
    preferences: {
        ageRange: [number, number];
        distance: number;
        interests: string[];
    };
    personalityProfile?: PersonalityProfile;
}

export interface PersonalityProfile {
    bigFive: {
        openness: number;
        conscientiousness: number;
        extraversion: number;
        agreeableness: number;
        neuroticism: number;
    };
    attachmentStyle: 'Secure' | 'Anxious' | 'Avoidant' | 'Disorganized';
    communicationStyle: 'Direct' | 'Diplomatic' | 'Supportive' | 'Analytical';
    compatibilityScore?: number;
}

export interface Match {
    id: string;
    userId: string;
    matchedUserId: string;
    matchedAt: Date;
    compatibilityScore: number;
    isActive: boolean;
}

export interface Message {
    id: string;
    matchId: string;
    senderId: string;
    content: string;
    timestamp: Date;
    isRead: boolean;
    aiSuggestion?: string;
}

export interface VerificationData {
    idDocument?: {
        type: 'passport' | 'driverLicense' | 'nationalId';
        verified: boolean;
        verifiedAt: Date;
    };
    education?: {
        institution: string;
        degree: string;
        verified: boolean;
    };
    employment?: {
        company: string;
        position: string;
        verified: boolean;
    };
    physical?: {
        height: number;
        weight: number;
        verified: boolean;
    };
}

export type RootStackParamList = {
    Onboarding: undefined;
    Login: undefined;
    Register: undefined;
    PersonalityTest: undefined;
    Verification: undefined;
    MainTabs: undefined;
    Profile: { userId: string };
    Chat: { matchId: string };
    Settings: undefined;
};

export type MainTabParamList = {
    Discovery: undefined;
    Matches: undefined;
    Messages: undefined;
    Profile: undefined;
};
