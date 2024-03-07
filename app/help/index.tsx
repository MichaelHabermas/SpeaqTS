import { assets } from '@/assets';
import { HelpMenuItem } from '@/components/HelpMenuItem';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { Gender, genders } from '@/ts/enums/Gender';
import { IGameCard } from '@/ts/interfaces/ICard';
import { createGameDeck, deckShuffle, getRandomArrayElement } from '@/utils/gameLogic';
import { getPollyVoice } from '@/utils/polly/pollyUtils';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { useRouter } from 'expo-router';
import { throttle } from 'lodash';
import { ReactElement, useRef } from 'react';
import { FlatList, View } from 'react-native';
import s from './_styles';
import { useTranslations } from '@/utils/translations/useTranslations';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';

const HelpScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();

    const { gameSettings, userProfile } = useAppContext();
    const { handlePlayAudio } = useAudioContext();
    const { languageToLearn } = userProfile;

    if (!gameSettings.currentDeckName || !languageToLearn) {
        throw new Error('Game improperly set up');
    }

    const currentDeck: IGameCard[] = createGameDeck(gameSettings.currentDeckName, languageToLearn);
    // This is a ref to prevent shuffle on each card tap, but a shuffle for every time returned to screen.
    const listData = useRef<IGameCard[]>(deckShuffle(currentDeck));

    //TODO: prevent multiple taps be same means as commencement bubbles, when fixed
    const handlePress = throttle((item: IGameCard): void => {
        const randomGender: Gender = getRandomArrayElement(genders);
        const voice: PollyVoice = getPollyVoice(randomGender, languageToLearn);
        handlePlayAudio({ sentence: item.cardText, voice });
    }, 1000);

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
