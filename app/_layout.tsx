import { Redirect, Stack } from 'expo-router';
import { View } from 'react-native';
import { ReactElement } from 'react';
import { ProvideAppContext } from '@/contexts/appContext/AppContextProvider';
import { ProvideAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';

export default function Layout(): ReactElement {
    return (
        <ProvideAppContext>
            <ProvideAudioContext>
                <Stack screenOptions={{ headerShown: false }} />
            </ProvideAudioContext>
        </ProvideAppContext>
    );
}
