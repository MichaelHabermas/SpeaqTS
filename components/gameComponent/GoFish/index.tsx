import { assets } from '@/assets';
import { AppText } from '@/components/AppText';
import { Screen } from '@/components/Screen';
import { CommencementModal } from '@/components/speechBubbles/CommencementModal';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { closers } from '@/data/incidentals/closers';
import { baseShadow, border, cardAspectRatio, StyleSheetTypes } from '@/styles/styles';
import { ScreenName } from '@/ts/enums/ScreenName';
import { IGameCard } from '@/ts/interfaces/ICard';
import { imageStyleProps } from '@/ts/types/imageStyleProps';
import { WINDOW_HEIGHT, WINDOW_WIDTH } from '@/utils/constants';
import { deckShuffle, getRandomArrayElement } from '@/utils/gameLogic';
import { getTabletResizeUnit } from '@/utils/responsive';
import { useRouter } from 'expo-router';
import { cloneDeep } from 'lodash';
import { ReactElement, useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';
import { defaultTheme } from '@/styles/themes';
import { GenderType } from '@/ts/enums/GenderType';

type Player = 0 | 1 | 2 | 3;
type Hands = Record<Player, IGameCard[]>;
type Scores = Record<Player, number>;

const { color } = defaultTheme;
const OPPONENT_ORDER = [0, 1, 2, 3] as const;
const testCard: IGameCard = { cardText: 'test', id: '0', image: 77, isFlipped: false, gender: GenderType.N };

const isCardInHand = (card: IGameCard, hand: IGameCard[]): boolean => hand.some(({ cardText }) => cardText === card.cardText);
const FULL_HAND_LENGTH: number = 6;
const isHandFull = (hand: IGameCard[]): boolean => hand.length === FULL_HAND_LENGTH;
const canAddCardToHand = (card: IGameCard, hand: IGameCard[]): boolean => !isCardInHand(card, hand) && !isHandFull(hand);

function UserCard(props: { isChosen: boolean; card: IGameCard; onPress: (card: IGameCard) => void }): ReactElement {
    const selectedCardStyle = (): StyleSheetTypes => (props.isChosen ? s.card_selected : {});

    return (
        <Pressable
            style={[s.card_user, selectedCardStyle()]}
            accessibilityLabel={props.card.cardText}
            onPress={(): void => props.onPress(props.card)}
        >
            <Image style={s.card_image} source={assets.cards.otherCards.cFront} />
            <Image style={s.card_image} source={props.card.image} />
        </Pressable>
    );
}

function UserPlayer(props: {
    hand: IGameCard[];
    chosenPlayerCard: IGameCard | null;
    onPress: (card: IGameCard) => void;
    score: number;
}): ReactElement {
    return (
        <View style={s.c_bottom}>
            <View style={s.cards_user}>
                {props.hand.map((card) => (
                    <UserCard card={card} isChosen={card.id === props.chosenPlayerCard?.id} onPress={props.onPress} key={card.id} />
                ))}
            </View>
            <View style={s.c_npc_right}>
                <Image accessibilityLabel={'Player'} source={assets.chars.icons.sasha} />
                <View style={s.c_score}>
                    <AppText fontSize={15} style={s.score_text}>
                        {props.score}
                    </AppText>
                </View>
            </View>
        </View>
    );
}

export const GoFish = (): ReactElement => {
    const router = useRouter();
    const { currentDeck, isClosersOpen, setIsClosersOpen } = useGameContext();

    const [hands, setHands] = useState<Hands>({ 0: [testCard], 1: [], 2: [], 3: [] });
    const [scores, setScores] = useState<Scores>({ 0: 0, 1: 0, 2: 0, 3: 0 });
    const [currPlayerTurn, setCurrPlayerTurn] = useState<Player>(0);
    const [chosenPlayerCard, setChosenPlayerCard] = useState<IGameCard | null>(null);

    const fishDeck = [...cloneDeep(currentDeck), ...cloneDeep(currentDeck)];

    const dealCards = (): void => {
        const shuffledDeck = deckShuffle(fishDeck);
        const b: IGameCard[] = [];
        const l: IGameCard[] = [];
        const t: IGameCard[] = [];
        const r: IGameCard[] = [];

        for (const card of shuffledDeck) {
            if (canAddCardToHand(card, b)) {
                b.push(card);
            } else if (canAddCardToHand(card, l)) {
                l.push(card);
            } else if (canAddCardToHand(card, t)) {
                t.push(card);
            } else if (canAddCardToHand(card, r)) {
                r.push(card);
            } else {
                // Illegitimate deal
                dealCards();
                return;
            }
        }

        const dealtHands: Hands = { 0: b, 1: l, 2: t, 3: r };
        setHands(dealtHands);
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

    const isGameOver = (): boolean => {
        const numberOfCardsInPlay: number = Object.values(hands).reduce((acc, hand) => acc + hand.length, 0);
        return numberOfCardsInPlay <= 0;
    };

    const handleGameOver = (): void => {
        if (isClosersOpen) {
            return;
        }
        setIsClosersOpen(true);
        const baseScores: number[] = Object.values(scores);
        const playerScore = scores['0'];

        if (Math.max(...baseScores) === playerScore) {
            // Player wins
        } else if (Math.min(...baseScores) === playerScore && baseScores.filter((score) => score === playerScore).length === 1) {
            // Player loses
        }
    };

    const updateTurn = (player: Player = currPlayerTurn): void => {
        if (isClosersOpen) {
            return;
        }
        if (isGameOver()) {
            handleGameOver();
            return;
        }

        const nextPlayerToCheck = player + 1;
        const nextPlayer: Player = nextPlayerToCheck > 3 ? 0 : (nextPlayerToCheck as Player);

        // If the next player has no cards, keep skipping players until a player with cards is found
        if (!hands[nextPlayer].length) {
            updateTurn(nextPlayer);
        } else {
            setCurrPlayerTurn(nextPlayer);
        }
    };

    const handlePlayerChoice = (player: 1 | 2 | 3): void => {
        // TODO: Add incidental for no player cards choice?
        if (currPlayerTurn !== 0 || !chosenPlayerCard || !hands[player].length) {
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

        // TODO: Speech bubbles

        setChosenPlayerCard(null);
        updateTurn();
    };

    const handlePlayerCardChoice = (card: IGameCard): void => {
        setChosenPlayerCard(card);
    };

    const handleNpcTurn = (): void => {
        if (!hands[currPlayerTurn].length) {
            updateTurn(currPlayerTurn);
            return;
        }
        const chosenCard: IGameCard = getRandomArrayElement(hands[currPlayerTurn]);
        const acceptableOpponents: Player[] = [...OPPONENT_ORDER].filter((p) => p !== currPlayerTurn && hands[p].length > 0);
        const opponent: Player = getRandomArrayElement(acceptableOpponents);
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

        // TODO: Speech bubbles

        updateTurn();
    };

    useEffect(() => {
        dealCards();
    }, []);

    useEffect(() => {
        if (isGameOver()) {
            handleGameOver();
        }
    }, [hands]);

    useEffect(() => {
        if (currPlayerTurn !== 0) {
            handleNpcTurn();
        }
    }, [currPlayerTurn]);

    const navButtonProps = {
        navLeft: handleOptionsBtn,
        navLeftIcon: assets.buttons.optionsIconLight,
        navRight: handleHelpBtn,
        navRightIcon: assets.buttons.helpIconLight,
    };

    return (
        <Screen navButtonProps={navButtonProps}>
            {isClosersOpen ? <CommencementModal incidentals={closers} isOpen={isClosersOpen} /> : <></>}
            <View style={s.c}>
                <View accessibilityLabel={'chars'} style={s.chars}>
                    <View style={s.c_top}>
                        <TouchableOpacity accessibilityLabel={'Top Npc'} style={s.p_top} onPress={(): void => handlePlayerChoice(2)}>
                            <View style={s.cards_top}>
                                {hands['2'].map((card) => (
                                    <View style={[s.card_npc, s.card_top]} accessibilityLabel={card.cardText} key={card.id}>
                                        <Image style={s.card_image} source={assets.cards.otherCards.cBack} />
                                    </View>
                                ))}
                            </View>
                            <View style={s.c_npc_right}>
                                <Image style={s.npc_img} source={assets.chars.icons.jessica} />
                                <View style={s.c_score}>
                                    <AppText fontSize={15} style={s.score_text}>
                                        {scores['2']}
                                    </AppText>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View style={s.c_middle}>
                        <View style={s.c_left}>
                            <TouchableOpacity accessibilityLabel={'Left Npc'} style={s.p_left} onPress={(): void => handlePlayerChoice(1)}>
                                <View style={s.cards_left}>
                                    {hands['1'].map((card) => (
                                        <View style={[s.card_npc, s.card_side]} accessibilityLabel={card.cardText} key={card.id}>
                                            <Image style={s.card_image} source={assets.cards.otherCards.cBack} />
                                        </View>
                                    ))}
                                </View>

                                <View style={s.c_npc_right}>
                                    <Image style={s.npc_img} source={assets.chars.icons.toby} />
                                    <View style={s.c_score}>
                                        <AppText fontSize={15} style={s.score_text}>
                                            {scores['1']}
                                        </AppText>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>
                        <View style={s.c_right}>
                            <TouchableOpacity
                                accessibilityLabel={'Right Npc'}
                                style={s.p_right}
                                onPress={(): void => handlePlayerChoice(3)}
                            >
                                <View style={s.cards_right}>
                                    {hands['3'].map((card) => (
                                        <View style={[s.card_npc, s.card_side]} accessibilityLabel={card.cardText} key={card.id}>
                                            <Image style={s.card_image} source={assets.cards.otherCards.cBack} />
                                        </View>
                                    ))}
                                </View>
                                <View style={s.c_npc_right}>
                                    <Image style={s.npc_img} source={assets.chars.icons.steven} />
                                    <View style={s.c_score}>
                                        <AppText fontSize={15} style={s.score_text}>
                                            {scores['3']}
                                        </AppText>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <UserPlayer
                        hand={hands['0']}
                        score={scores['0']}
                        chosenPlayerCard={chosenPlayerCard}
                        onPress={handlePlayerCardChoice}
                    />
                </View>
            </View>
        </Screen>
    );
};

const cardStyle: imageStyleProps = {
    height: '100%',
    aspectRatio: cardAspectRatio,
    width: '100%',
    position: 'absolute',
    resizeMode: 'contain',
};

const s = StyleSheet.create({
    c: {
        height: WINDOW_HEIGHT,
        width: WINDOW_WIDTH,
    },
    c_bottom: {
        // ...border(),
        alignItems: 'center',
        flex: 1.5,
        justifyContent: 'flex-end',
    },
    c_left: {
        // ...border(),
        alignItems: 'center',
        flex: 1,
        flexDirection: 'row-reverse',
        justifyContent: 'flex-end',
    },
    c_middle: {
        // ...border(),
        flex: 1,
        flexDirection: 'row',
    },
    c_npc_right: {
        position: 'relative',
    },
    c_right: {
        // ...border(),
        alignItems: 'center',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    c_score: {
        ...border(color.white, 3),
        alignItems: 'center',
        backgroundColor: color.red,
        borderRadius: 100,
        height: 30,
        justifyContent: 'center',
        position: 'absolute',
        width: 30,
    },
    c_top: {
        // ...border(),
        alignItems: 'center',
        flex: 1,
    },
    card_image: cardStyle,
    card_npc: {
        // ...border(),
        ...baseShadow(),
        aspectRatio: cardAspectRatio,
        height: getTabletResizeUnit(7, 5),
    },
    card_selected: {
        height: getTabletResizeUnit(13, 10),
    },
    card_side: {
        marginTop: -35,
        transform: [{ rotate: '90deg' }],
    },
    card_top: {
        margin: -5,
    },
    card_user: {
        // ...border(),
        ...baseShadow(), // Why doesn't the Android shadow work here?
        aspectRatio: cardAspectRatio,
        height: getTabletResizeUnit(10, 7),
        margin: -5,
    },
    cards_left: {
        // ...border(),
    },
    cards_right: {
        // ...border(),
    },
    cards_top: {
        // ...border(),
        flexDirection: 'row',
        marginLeft: 15,
    },
    cards_user: {
        // ...border(),
        alignItems: 'flex-end',
        flexDirection: 'row',
        marginLeft: 15,
    },
    chars: {
        // ...border(),
        flex: 1,
    },
    npc_img: {
        height: 100,
        resizeMode: 'contain',
        width: 100,
    },
    p_left: {
        // ...border(),
        alignItems: 'center',
        flexDirection: 'row-reverse',
    },
    p_right: {
        // ...border(),
        alignItems: 'center',
        flexDirection: 'row',
    },
    p_top: {
        alignItems: 'center',
        flexDirection: 'column-reverse',
    },
    score_text: {
        color: color.white,
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
