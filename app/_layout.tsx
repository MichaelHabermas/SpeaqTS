import { ScreenName } from '@/ts/enums/ScreenName';
import { Stack } from 'expo-router';
import { ReactElement } from 'react';
import { ProvideAppContext } from '@/contexts/appContext/AppContextProvider';
import { ProvideAudioContext } from '@/contexts/audioContext/AudioContextProvider';

export default function Layout(): ReactElement {
    return (
        <ProvideAppContext>
            <ProvideAudioContext>
                <Stack screenOptions={{ headerShown: false }} initialRouteName={ScreenName.Start} />
            </ProvideAudioContext>
        </ProvideAppContext>
    );
}
