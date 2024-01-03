import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ReactElement } from 'react';
import { enableScreens } from 'react-native-screens';

import { RootStackParamList } from './RootStackParams';
import { GameOverScreen } from '../screens/GameOverScreen';
import { GamePlayScreen } from '../screens/GamePlayScreen';
import { HelpScreen } from '../screens/HelpScreen';
import { LevelSelectScreen } from '../screens/LevelSelectScreen';
import { OptionsResetScreen } from '../screens/OptionsResetScreen';
import { OptionsScreen } from '../screens/OptionsScreen';
import { StartScreen } from '../screens/StartScreen';
import { TestScreen } from '../screens/TestScreen';
import { UserProfileScreen } from '../screens/UserProfileScreen';
import { ScreenName } from '../ts/enums/ScreenName';

export const Navigator = (): ReactElement => {
    // Enable screens for better performance // When the hell did this happen?
    enableScreens();

    const Stack = createNativeStackNavigator<RootStackParamList>();

    const StackNavigator = (): ReactElement => (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name={ScreenName.Start} component={StartScreen} />
            <Stack.Screen name={ScreenName.Test} component={TestScreen} />
            <Stack.Screen name={ScreenName.OptionsReset} component={OptionsResetScreen} />
            <Stack.Screen name={ScreenName.UserProfile} component={UserProfileScreen} />
            <Stack.Screen name={ScreenName.LevelSelect} component={LevelSelectScreen} />
            {/* TODO: make a Tutorial Screen */}
            {/* TODO: make a pre-game screen for help text, 1 before, and in Help screen? */}
            {/* TODO: Commencement screen */}
            <Stack.Screen name={ScreenName.GamePlay} component={GamePlayScreen} />
            <Stack.Screen name={ScreenName.Options} component={OptionsScreen} />
            <Stack.Screen name={ScreenName.Help} component={HelpScreen} />
            <Stack.Screen name={ScreenName.GameOver} component={GameOverScreen} />
        </Stack.Navigator>
    );

    return <StackNavigator />;
};
