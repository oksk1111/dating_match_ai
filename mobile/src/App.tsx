import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import AppNavigator from './navigation/AppNavigator';

const App: React.FC = () => {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
                <AppNavigator />
            </NavigationContainer>
        </SafeAreaProvider>
    );
};

export default App;
