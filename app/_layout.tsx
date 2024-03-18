import { Stack } from 'expo-router';
import { ReactElement } from 'react';
import { ProvideAppContext } from '@/contexts/appContext/AppContextProvider';
import { ProvideAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import '../global.css';

export default function Layout(): ReactElement {
    return (
        <ProvideAppContext>
            <ProvideAudioContext>
                <Stack screenOptions={{ headerShown: false }} />
            </ProvideAudioContext>
        </ProvideAppContext>
    );
}
