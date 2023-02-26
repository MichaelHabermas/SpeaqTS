import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { enableScreens } from 'react-native-screens';

import { RootStackParamList } from './RootStackParams';
import { ScreenName } from '../contexts/appContext/IAppContext';
import { GameOverScreen } from '../screens/GameOverScreen';
import { GamePlayScreen } from '../screens/GamePlayScreen';
import { HelpScreen } from '../screens/HelpScreen';
import { LevelSelectScreen } from '../screens/LevelSelectScreen';
import { OptionsResetScreen } from '../screens/OptionsResetScreen';
import { OptionsScreen } from '../screens/OptionsScreen';
import { StartScreen } from '../screens/StartScreen';
import { UserProfileScreen } from '../screens/UserProfileScreen';

const Navigator = (): JSX.Element => {
    // Enable screens for better performance
    enableScreens();

    const Stack = createNativeStackNavigator<RootStackParamList>();

    const StackNavigator = (): JSX.Element => (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name={ScreenName.Start} component={StartScreen} />
            <Stack.Screen name={ScreenName.OptionsReset} component={OptionsResetScreen} />
            <Stack.Screen name={ScreenName.UserProfile} component={UserProfileScreen} />
            <Stack.Screen name={ScreenName.LevelSelect} component={LevelSelectScreen} />
            {/* TODO: make a pre-game screen for help text, 1 before, on in Help screen? */}
            <Stack.Screen name={ScreenName.GamePlay} component={GamePlayScreen} />
            <Stack.Screen name={ScreenName.Options} component={OptionsScreen} />
            <Stack.Screen name={ScreenName.Help} component={HelpScreen} />
            <Stack.Screen name={ScreenName.GameOver} component={GameOverScreen} />
        </Stack.Navigator>
    );

    return <StackNavigator />;
};

export default Navigator;
