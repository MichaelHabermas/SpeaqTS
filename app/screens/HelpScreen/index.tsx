import { debounce } from 'lodash';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { FlashList } from "@shopify/flash-list";

import s from './styles';
import { assets } from '../../assets';
import { HelpMenuItem } from '../../components/HelpMenuItem';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { IHelpCard } from '../../ts/interfaces/IHelpCard';
import { useAudio } from '../../utils/audioLogic/useAudio';
import { getPollyVoice } from '../../utils/polly/pollyUtils';
import { PollyVoice } from '../../utils/polly/PollyVoice';
import { IScreenNavigationProps } from '../screenTypes';

export const HelpScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { deckInPlay, userProfile, t } = useAppContext();
    const { languageToLearn } = userProfile;
    const { handlePlayAudio } = useAudio();
    
    const [helpCards, setHelpCards] = useState<IHelpCard[]>([]);
    
    const updateHelpCards = (): void => {
        const currLanguageToLearn: Language = languageToLearn ?? Language.English;
        const helpCards: IHelpCard[] = deckInPlay.map((card) => ({
            id: card.id,
            image: card.image,
            name: card.languages[currLanguageToLearn],
        }));

        setHelpCards(helpCards);
    };

    const handlePress = debounce(async (item: IHelpCard): Promise<void> => {
        if (languageToLearn) {
            const randNum = Math.floor(Math.random() * 2);  
            const gender = [Gender.Female, Gender.Male][randNum];
            const voiceId: PollyVoice = getPollyVoice(gender, languageToLearn);
            await handlePlayAudio(item.name, voiceId);
        }
    }, 1000);

    useEffect(() => {
        updateHelpCards();
    }, [deckInPlay]);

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
                        (<HelpMenuItem
                            card={item}
                            onPress={handlePress}
                        />)
                    }
                />
            </View>
        </Screen>
    );
};
