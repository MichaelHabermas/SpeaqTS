import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';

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
import { IScreenNavigationProps } from '../screenTypes';

export const HelpScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { currentDeck, userProfile } = useAppContext();

    const [helpCards, setHelpCards] = useState<IHelpCard[]>([]);
    
    const { handlePlayAudio } = useAudio();
    
    const updateHelpCards = (): void => {
        const currLanguageToLearn: Language = userProfile.languageToLearn ?? Language.English;
        const helpCards: IHelpCard[] = currentDeck.map((card) => ({
            id: card.id,
            image: card.image,
            name: card.languages[currLanguageToLearn],
        }));

        setHelpCards(helpCards);
    };

    const handlePress = (item: IHelpCard): void => {
        // TODO: have the card audio play here
        // Randomize name and gender
        console.log(`Card ${item.name} pressed`);

        if (userProfile.languageToLearn) { // ??
            const randNum = Math.floor(Math.random() * 2);  
            const gender = [Gender.Female, Gender.Male][randNum];
            handlePlayAudio(item.name, gender);
        }
    };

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
                title={'Help'}
            />
            <View style={s.help_screen_container}>
                <FlatList 
                    data={helpCards}
                    keyExtractor={({ id }): string => id}
                    showsVerticalScrollIndicator={false}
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
