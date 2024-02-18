import { assets } from '@/assets';
import { HelpMenuItem } from '@/components/HelpMenuItem';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { Gender, genders } from '@/ts/enums/Gender';
import { IGameCard } from '@/ts/interfaces/ICard';
import { useAudio } from '@/utils/audioLogic/useAudio';
import { deckShuffle, getRandomArrayElement } from '@/utils/gameLogic';
import { getPollyVoice } from '@/utils/polly/pollyUtils';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { useRouter } from 'expo-router';
import { throttle } from 'lodash';
import { ReactElement, useEffect, useRef } from 'react';
import { FlatList, View } from 'react-native';
import s from './_styles';
import { useTranslations } from '@/utils/translations/useTranslations';

const HelpScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();

    const { currentDeck, userProfile } = useAppContext();
    const { handlePlayAudio } = useAudio();
    const { languageToLearn } = userProfile;

    // This is a ref to prevent shuffle on each card tap, but a shuffle for every time returned to screen.
    const listData = useRef<IGameCard[]>(deckShuffle(currentDeck));

    const handlePress = throttle((item: IGameCard): void => {
        if (languageToLearn) {
            const randomGender: Gender = getRandomArrayElement(genders);
            const voice: PollyVoice = getPollyVoice(randomGender, languageToLearn);
            handlePlayAudio(item.cardText, voice);
        }
    }, 1000);

    useEffect(() => {
        console.log('GameOverScreen');
    }, []);

    return (
        <Screen darkScreen style={s.help_screen_screen}>
            <ScreenHeader
                showRightButton
                navRight={(): void => router.back()}
                navRightIcon={assets.buttons.cancelIconDark}
                showLeftButton
                // navLeft={(): boolean => {}} // To sentence Help screen
                navLeftIcon={assets.buttons.helpIconDark}
                showTitle
                title={t('help')}
            />
            <View style={s.help_screen_container}>
                <FlatList
                    data={listData.current}
                    keyExtractor={({ id }): string => id}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }): ReactElement => <HelpMenuItem card={item} onPress={handlePress} />}
                />
            </View>
        </Screen>
    );
};

export default HelpScreen;
