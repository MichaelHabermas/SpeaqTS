import { FlashList } from '@shopify/flash-list';
import { throttle } from 'lodash';
import { View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { HelpMenuItem } from '../../components/HelpMenuItem';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IScreenNavigationProps } from '../../navigation/navigationTypes';
import { Gender } from '../../ts/enums/Gender';
import { IGameCard } from '../../ts/interfaces/ICard';
import { useAudio } from '../../utils/audioLogic/useAudio';
import { getPollyVoice } from '../../utils/polly/pollyUtils';
import { PollyVoice } from '../../utils/polly/PollyVoice';
import { useTranslations } from '../../utils/translations/useTranslations';

export const HelpScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { t } = useTranslations();

    const { currentDeck, userProfile } = useAppContext();
    const { handlePlayAudio } = useAudio();
    const { languageToLearn } = userProfile;

    const handlePress = throttle((item: IGameCard): void => {
        if (languageToLearn) {
            const randNum: number = Math.floor(Math.random() * 2);
            const gender: Gender = Object.values(Gender)[randNum];
            const voiceId: PollyVoice = getPollyVoice(gender, languageToLearn);
            handlePlayAudio(item.cardText, voiceId);
        }
    }, 1000);

    return (
        <Screen darkScreen style={s.help_screen_screen}>
            <ScreenHeader
                showRightButton
                navRight={(): boolean => navigation.goBack()}
                navRightIcon={assets.buttons.cancelIconDark}
                showLeftButton
                // navLeft={(): boolean => {}} // To sentence Help screen
                navLeftIcon={assets.buttons.helpIconDark}
                showTitle
                title={t('help')}
            />
            <View style={s.help_screen_container}>
                <FlashList
                    data={currentDeck}
                    keyExtractor={({ id }): string => id}
                    showsVerticalScrollIndicator={false}
                    estimatedItemSize={12}
                    renderItem={({ item }): JSX.Element => <HelpMenuItem card={item} onPress={handlePress} />}
                />
            </View>
        </Screen>
    );
};
