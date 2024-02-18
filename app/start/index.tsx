import { useRouter } from 'expo-router';
import { ReactElement, useEffect } from 'react';
import { Image, View } from 'react-native';
import s from './_styles';
import { assets } from '@/assets';
import { ButtonMain } from '@/components/ButtonMain';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';

const StartScreen = (): ReactElement => {
    const router = useRouter();
    const { isProfileCreated } = useAppContext();
    const { OptionsReset, UserProfile, LevelSelect, Test } = ScreenName;

    const showTestButton = process.env.NODE_ENV === 'development';

    const handleStartPress = (): void => router.push(isProfileCreated ? LevelSelect : UserProfile);

    const handleTestPress = (): void => router.push(Test);

    useEffect(() => {
        console.log('StartScreen');
    }, []);

    return (
        <Screen style={s.start_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): void => router.push(OptionsReset)}
                navLeftIcon={assets.buttons.optionsIconLight}
                showRightButton
                // navRight={(): void => router.push("THE STORE")}
                navRightIcon={assets.buttons.shopIconLight}
            />

            <View style={s.container}>
                <Image source={assets.menuAssets.betaTitle} style={s.logo} />
                <ButtonMain textKey={'start'} onPress={handleStartPress} />
                {showTestButton && <ButtonMain textKey={'test'} onPress={handleTestPress} />}
            </View>
        </Screen>
    );
};

export default StartScreen;
