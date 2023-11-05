import { FlashList } from '@shopify/flash-list';
import { throttle } from 'lodash';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { HelpMenuItem } from '../../components/HelpMenuItem';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Gender } from '../../ts/enums/Gender';
import { IGameCard } from '../../ts/interfaces/ICard';
import { keysOf } from '../../ts/types/PickFromEnum';
import { useAudio } from '../../utils/audioLogic/useAudio';
import { getPollyVoice } from '../../utils/polly/pollyUtils';
import { PollyVoice } from '../../utils/polly/PollyVoice';
import { useTranslations } from '../../utils/translations/useTranslations';
import { IScreenNavigationProps } from '../screenTypes';

export const HelpScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { t } = useTranslations();

    const { currentDeck, userProfile } = useAppContext();
    const { handlePlayAudio } = useAudio();
    const { languageToLearn } = userProfile;

    const [helpCards, setHelpCards] = useState<IGameCard[]>([]);

    const updateHelpCards = (): void => {
        setHelpCards(currentDeck);
    };

    const handlePress = throttle((item: IGameCard): void => {
        if (languageToLearn) {
            const randNum: number = Math.floor(Math.random() * 2);
            const gender = keysOf(Gender)[randNum] as Gender;
            const voiceId: PollyVoice = getPollyVoice(gender, languageToLearn);
            handlePlayAudio(item.cardText, voiceId);
        }
    }, 1000);

    useEffect(() => {
        updateHelpCards();
    }, [currentDeck]);

    return (
        <Screen darkScreen style={s.help_screen_screen}>
            <ScreenHeader
                showRightButton
                navRight={(): boolean => navigation.goBack()}
                navRightIcon={assets.buttons.cancelIconDark}
                showTitle
                title={t('help')}
            />
            <View style={s.help_screen_container}>
                <FlashList
                    data={helpCards}
                    keyExtractor={({ id }): string => id}
                    showsVerticalScrollIndicator={false}
                    estimatedItemSize={12}
                    renderItem={({ item }): JSX.Element =>
                        (<HelpMenuItem card={item} onPress={handlePress} />)
                    }
                />
            </View>
        </Screen>
    );
};
