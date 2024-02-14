import { ScreenName } from '@/ts/enums/ScreenName';
import { Stack } from 'expo-router';
import { ReactElement } from 'react';
import { ProvideAppContext } from '@/contexts/appContext/AppContextProvider';

export default function Layout(): ReactElement {
    return (
        <ProvideAppContext>
            <Stack screenOptions={{ headerShown: false }} initialRouteName={ScreenName.Start} />
        </ProvideAppContext>
    );
}
