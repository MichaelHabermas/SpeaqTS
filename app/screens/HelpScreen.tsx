import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { assets } from '../assets';
import HelpMenuItem from '../components/HelpMenuItem';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext, IHelpCard, Language } from '../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from './screenTypes';

const HelpScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { currentDeck, userProfile, styles } = useContext<IAppContext>(AppContext);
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
        <Screen darkScreen style={styles.helpScreenScreen}>
            <ScreenHeader
                showRightButton
                navRight={() => navigation.goBack()}
                navRightIcon={assets.buttons.cancelIconDark}
                showTitle
                title={'Help'}
            />
            <View style={styles.helpScreenContainer}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.helpScreenSubContainer}>
                        {helpCards.map((card, i) => (
                            <View key={i}>
                                <HelpMenuItem
                                    onPress={() => {
                                        // TODO: have the card audio play here
                                        console.log(`Card ${card.name} pressed`);
                                    }}
                                    card={card}
                                />
                                <View style={styles.helpDivider} />
                            </View>
                        ))}
                    </View>
                </ScrollView>
            </View>
        </Screen>
    );
};

export default HelpScreen;
