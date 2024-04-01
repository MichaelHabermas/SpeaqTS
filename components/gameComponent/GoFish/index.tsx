import { assets } from '@/assets';
import { Screen } from '@/components/Screen';
import { CommencementModal } from '@/components/speechBubbles/CommencementModal';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { closers } from '@/data/incidentals/closers';
import { baseShadow, border, cardAspectRatio } from '@/styles/styles';
import { ScreenName } from '@/ts/enums/ScreenName';
import { IGameCard } from '@/ts/interfaces/ICard';
import { imageStyleProps } from '@/ts/types/imageStyleProps';
import { WINDOW_HEIGHT, WINDOW_WIDTH } from '@/utils/constants';
import { deckShuffle, getRandomArrayElement } from '@/utils/gameLogic';
import { getTabletResizeUnit } from '@/utils/responsive';
import { useRouter } from 'expo-router';
import { cloneDeep } from 'lodash';
import { ReactElement, useEffect, useState } from 'react';
import { Image, LayoutChangeEvent, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const halfHeight: number = WINDOW_HEIGHT / 2;
const halfWidth: number = WINDOW_WIDTH / 2;
const FULL_HAND_LENGTH: number = 6;
const OPPONENT_ORDER = [0, 1, 2, 3] as const;

type Player = 0 | 1 | 2 | 3;

interface IHands {
    '0': IGameCard[];
    '1': IGameCard[];
    '2': IGameCard[];
    '3': IGameCard[];
}
interface IScores {
    '0': number;
    '1': number;
    '2': number;
    '3': number;
}

export const GoFish = (): ReactElement => {
    const router = useRouter();
    const { top } = useSafeAreaInsets();
    const { currentDeck, isClosersOpen, setIsClosersOpen } = useGameContext();

    const fishDeck = deckShuffle([...cloneDeep(currentDeck), ...cloneDeep(currentDeck)]);

    const [iconWidth, setIconWidth] = useState<number>(20);
    const [hands, setHands] = useState<IHands>({ '0': [], '1': [], '2': [], '3': [] });
    const [scores, setScores] = useState<IScores>({ '0': 0, '1': 0, '2': 0, '3': 0 });
    const [currPlayerTurn, setCurrPlayerTurn] = useState<Player>(0);
    const [chosenPlayerCard, setChosenPlayerCard] = useState<IGameCard | null>(null);

    const charOffset: number = iconWidth / 2;
    const vertOffset: number = halfHeight - charOffset;
    const horizOffset: number = halfWidth - charOffset;
    const vertStyle = { bottom: vertOffset };
    const horizStyle = { left: horizOffset };
    const styleAdjustment = { height: WINDOW_HEIGHT - top };

    const isCardInHand = (card: IGameCard, hand: IGameCard[]): boolean => {
        return hand.some(({ id }) => id === card.id);
    };

    const dealCards = (): void => {
        const b: IGameCard[] = [];
        const l: IGameCard[] = [];
        const t: IGameCard[] = [];
        const r: IGameCard[] = [];

        for (const card of fishDeck) {
            if (!isCardInHand(card, b) && b.length < FULL_HAND_LENGTH) {
                b.push(card);
            } else if (!isCardInHand(card, l) && l.length < FULL_HAND_LENGTH) {
                l.push(card);
            } else if (!isCardInHand(card, t) && t.length < FULL_HAND_LENGTH) {
                t.push(card);
            } else if (!isCardInHand(card, r) && r.length < FULL_HAND_LENGTH) {
                r.push(card);
            }
        }

        const dealtHands: IHands = { 0: b, 1: l, 2: t, 3: r };
        setHands(dealtHands);
    };

    const handleOnLayout = (e: LayoutChangeEvent): void => {
        const { width } = e.nativeEvent.layout;
        setIconWidth(width);
    };

    const handleNavButtonTap = (screen: ScreenName): void => {
        router.push(screen);
    };

    const handleHelpBtn = (): void => {
        handleNavButtonTap(ScreenName.Help);
    };

    const handleOptionsBtn = (): void => {
        handleNavButtonTap(ScreenName.Options);
    };

    const navButtonProps = {
        navLeft: handleOptionsBtn,
        navLeftIcon: assets.buttons.optionsIconLight,
        navRight: handleHelpBtn,
        navRightIcon: assets.buttons.helpIconLight,
    };

    const isGameOver = (): boolean => {
        for (const player in hands) {
            if (hands[player].length !== 0) {
                return false;
            }
        }
        return true;
    };

    const updateTurn = (player: Player = currPlayerTurn): void => {
        if (isClosersOpen) {
            return;
        }
        if (isGameOver()) {
            setIsClosersOpen(true);
            return;
        }

        const nextPlayerToCheck = player + 1;
        const nextPlayer: Player = nextPlayerToCheck > 3 ? 0 : (nextPlayerToCheck as Player);

        // If the next player has no cards, keep skipping players until a player with cards is found
        if (hands[nextPlayer].length === 0) {
            updateTurn(nextPlayer);
        } else {
            setCurrPlayerTurn(nextPlayer);
        }
    };

    const handlePlayerChoice = (player: 1 | 2 | 3): void => {
        if (currPlayerTurn !== 0 || !chosenPlayerCard) {
            return;
        }

        const foundPair: IGameCard | undefined = hands[player].find(({ id }) => id === chosenPlayerCard.id);

        if (foundPair) {
            setHands((prev) => {
                const newHands = cloneDeep(prev);
                newHands['0'] = newHands['0'].filter(({ id }) => id !== chosenPlayerCard.id);
                newHands[player] = newHands[player].filter(({ id }) => id !== chosenPlayerCard.id);
                return newHands;
            });
            setScores((prev) => ({ ...prev, '0': prev['0'] + 1 }));
        }

        setChosenPlayerCard(null);
        updateTurn();
    };

    const handlePlayerCardChoice = (card: IGameCard): void => {
        setChosenPlayerCard(card);
    };

    const handleNpcTurn = (): void => {
        const chosenCard: IGameCard = getRandomArrayElement(hands[currPlayerTurn]);
        const opponent: 0 | 1 | 2 | 3 = getRandomArrayElement([...OPPONENT_ORDER].filter((p) => p !== currPlayerTurn));
        const foundPair: IGameCard | undefined = hands[opponent].find(({ id }) => id === chosenCard.id);

        if (foundPair) {
            setHands((prev) => {
                const newHands = cloneDeep(prev);
                newHands[currPlayerTurn] = newHands[currPlayerTurn].filter(({ id }) => id !== chosenCard.id);
                newHands[opponent] = newHands[opponent].filter(({ id }) => id !== chosenCard.id);
                return newHands;
            });
            setScores((prev) => ({ ...prev, [currPlayerTurn]: prev[currPlayerTurn] + 1 }));
        }

        updateTurn();
    };

    useEffect(() => {
        dealCards();
    }, []);

    useEffect(() => {
        if (currPlayerTurn !== 0) {
            handleNpcTurn();
        }
    }, [currPlayerTurn]);

    // const bubble = currCardText ? (
    //     <SpeechBubble speaker={speaker} speechCount={speechCount} speechBubbleText={gamePlayBubbleText} isTappable />
    // ) : (
    //     <></>
    // );
    // console.log('fishDeck', fishDeck.length);
    // console.log(
    //     '1',
    //     hands.1.map((hand) => hand.cardText),
    // );
    // console.log(
    //     '2',
    //     hands.2.map((hand) => hand.cardText),
    // );
    // console.log(
    //     '3',
    //     hands.3.map((hand) => hand.cardText),
    // );
    // console.log(
    //     '0',
    //     hands.0.map((hand) => hand.cardText),
    // );
    console.log('scores', scores);

    return (
        <Screen navButtonProps={navButtonProps}>
            {isClosersOpen ? <CommencementModal incidentals={closers} isOpen={isClosersOpen} /> : <></>}
            <View style={[s.c, styleAdjustment]}>
                <View accessibilityLabel={'chars'} style={s.chars}>
                    <TouchableOpacity
                        accessibilityLabel={'Left Npc'}
                        onPress={(): void => handlePlayerChoice(1)}
                        style={[s.char_l, vertStyle]}
                    >
                        <Image onLayout={handleOnLayout} source={assets.chars.icons.toby} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        accessibilityLabel={'Top Npc'}
                        onPress={(): void => handlePlayerChoice(2)}
                        style={[s.char_t, horizStyle]}
                    >
                        <Image source={assets.chars.icons.jessica} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        accessibilityLabel={'Right Npc'}
                        onPress={(): void => handlePlayerChoice(3)}
                        style={[s.char_r, vertStyle]}
                    >
                        <Image source={assets.chars.icons.steven} />
                    </TouchableOpacity>
                    <View style={[s.char_b, horizStyle]}>
                        <View style={s.cards}>
                            {hands['0'].map((card) => (
                                <TouchableOpacity
                                    style={s.card}
                                    accessibilityLabel={card.cardText}
                                    key={card.id}
                                    onPress={(): void => handlePlayerCardChoice(card)}
                                >
                                    <Image style={s.card_image} source={assets.cards.otherCards.cFront} />
                                    <Image style={s.card_image} source={card.image} />
                                </TouchableOpacity>
                            ))}
                        </View>
                        <Image accessibilityLabel={'Player'} source={assets.chars.icons.sasha} />
                    </View>
                </View>
            </View>
        </Screen>
    );
};

const cardStyle: imageStyleProps = {
    height: '100%',
    width: '100%',
    position: 'absolute',
    resizeMode: 'contain',
};

const s = StyleSheet.create({
    c: {
        width: WINDOW_WIDTH,
    },
    card: {
        ...baseShadow(), // Why doesn't the Android shadow work here?
        aspectRatio: cardAspectRatio,
        height: getTabletResizeUnit(13, 10),
    },
    card_image: cardStyle,
    cards: {
        ...border(),
        flexDirection: 'row',
        width: '100%',
        // justifyContent: 'center',
        // position: 'relative',
    },
    char_b: {
        ...border(),
        bottom: 0,
        position: 'absolute',
        width: '100%',
    },
    char_l: {
        left: 0,
        position: 'absolute',
    },
    char_r: {
        position: 'absolute',
        right: 0,
    },
    char_t: {
        position: 'absolute',
        top: 0,
    },
    chars: {
        ...border(),
        flex: 1,
        position: 'relative',
    },
});
