import React from "react";
import {
    NavigationContainer,
    TypedNavigator,
    ParamListBase,
    StackNavigationState,
} from '@react-navigation/native';
import {
    createNativeStackNavigator,
    NativeStackNavigationOptions,
    NativeStackNavigationEventMap,
} from '@react-navigation/native-stack';

import { NativeStackNavigatorProps } from '@react-navigation/native-stack/lib/typescript/src/types';

// screens
import GameOverScreen from "../screens/GameOverScreen";
import GamePlayScreen from "../screens/GamePlayScreen";
import HelpScreen from "../screens/HelpScreen";
import LevelSelectScreen from "../screens/LevelSelectScreen";
import OptionsScreen from "../screens/OptionsScreen";
import OptionsResetScreen from "../screens/OptionsResetScreen";
import StartScreen from "../screens/StartScreen";
import UserProfileScreen from "../screens/UserProfileScreen";
import {ScreenName} from "../contexts/appContext/AppContextProvider";

//redux
// import store from "./store/store";
// import { Provider } from "react-redux";

const Navigator = (): JSX.Element => {
    const Stack: TypedNavigator<
        ParamListBase,
        StackNavigationState<ParamListBase>,
        NativeStackNavigationOptions,
        NativeStackNavigationEventMap,
        ({
             id,
             initialRouteName,
             children,
             screenListeners,
             screenOptions,
             ...rest
         }: NativeStackNavigatorProps) => JSX.Element
    > = createNativeStackNavigator();

    const StackNavigator = (): JSX.Element => (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name={ScreenName.Start} component={StartScreen} />
            <Stack.Screen name={ScreenName.OptionsReset} component={OptionsResetScreen} />
            <Stack.Screen name={ScreenName.UserProfile} component={UserProfileScreen} />
            <Stack.Screen name={ScreenName.LevelSelect} component={LevelSelectScreen} />
            <Stack.Screen name={ScreenName.GamePlay} component={GamePlayScreen} />
            <Stack.Screen name={ScreenName.Options} component={OptionsScreen} />
            <Stack.Screen name={ScreenName.Help} component={HelpScreen} />
            <Stack.Screen name={ScreenName.GameOver} component={GameOverScreen} />
        </Stack.Navigator>
    );

    return <StackNavigator />;
};

export default Navigator;
