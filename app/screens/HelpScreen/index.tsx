import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import HelpMenuItem from '../../components/HelpMenuItem';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IHelpCard, Language } from '../../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from '../screenTypes';

const HelpScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { currentDeck, userProfile } = useAppContext();

    const [helpCards, setHelpCards] = useState<IHelpCard[]>([]);

    useEffect(() => {
        const helpCards: IHelpCard[] = currentDeck.map((card) => {
            return {
                id: card.id,
                image: card.image,
                name: card.languages[userProfile.languageToLearn ?? Language.English],
            };
        });
        setHelpCards(helpCards);
    }, []);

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
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={s.help_screen_sub_container}>
                        {helpCards.map((card) => (
                            <View key={card.id}>
                                <HelpMenuItem
                                    card={card}
                                    onPress={(): void => {
                                        // TODO: have the card audio play here
                                        console.log(`Card ${card.name} pressed`);
                                    }}
                                />
                                <View style={s.help_divider} />
                            </View>
                        ))}
                    </View>
                </ScrollView>
            </View>
        </Screen>
    );
};

export default HelpScreen;
