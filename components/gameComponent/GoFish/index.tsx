import { assets } from '@/assets';
import { Screen } from '@/components/Screen';
import { CommencementModal } from '@/components/speechBubbles/CommencementModal';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { closers } from '@/data/incidentals/closers';
import { ScreenName } from '@/ts/enums/ScreenName';
import { IGameCard } from '@/ts/interfaces/ICard';
import { WINDOW_HEIGHT, WINDOW_WIDTH } from '@/utils/constants';
import { deckShuffle, getRandomArrayElement } from '@/utils/gameLogic';
import { useRouter } from 'expo-router';
import { cloneDeep } from 'lodash';
import { ReactElement, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GenderType } from '@/ts/enums/GenderType';
import { UserPlayer } from './UserPlayer';
import { RightPlayer } from './RightPlayer';
import { LeftPlayer } from './LeftPlayer';
import { TopPlayer } from './TopPlayer';

type Player = 0 | 1 | 2 | 3;
type Hands = Record<Player, IGameCard[]>;
type Scores = Record<Player, number>;

const OPPONENT_ORDER = [0, 1, 2, 3] as const;
const TEST_CARD: IGameCard = { cardText: 'test', id: '0', image: 77, isFlipped: false, gender: GenderType.N };
const FULL_HAND_LENGTH = 6;

const isCardInHand = (card: IGameCard, hand: IGameCard[]): boolean => hand.some(({ cardText }) => cardText === card.cardText);
const isHandFull = (hand: IGameCard[]): boolean => hand.length === FULL_HAND_LENGTH;
const canAddCardToHand = (card: IGameCard, hand: IGameCard[]): boolean => !isCardInHand(card, hand) && !isHandFull(hand);

export const GoFish = (): ReactElement => {
  const router = useRouter();
  const { currentDeck, isClosersOpen, setIsClosersOpen } = useGameContext();

  const [hands, setHands] = useState<Hands>({ 0: [TEST_CARD], 1: [], 2: [], 3: [] });
  const [scores, setScores] = useState<Scores>({ 0: 0, 1: 0, 2: 0, 3: 0 });
  const [currPlayerTurn, setCurrPlayerTurn] = useState<Player>(0);
  const [chosenPlayerCard, setChosenPlayerCard] = useState<IGameCard | null>(null);

  const fishDeck = [...cloneDeep(currentDeck), ...cloneDeep(currentDeck)];

  const dealCards = (): void => {
    const shuffledDeck = deckShuffle(fishDeck);
    const top: IGameCard[] = [];
    const right: IGameCard[] = [];
    const bottom: IGameCard[] = [];
    const left: IGameCard[] = [];

    for (const card of shuffledDeck) {
      if (canAddCardToHand(card, bottom)) {
        bottom.push(card);
      } else if (canAddCardToHand(card, left)) {
        left.push(card);
      } else if (canAddCardToHand(card, top)) {
        top.push(card);
      } else if (canAddCardToHand(card, right)) {
        right.push(card);
      } else {
        // Illegitimate deal
        dealCards();
        return;
      }
    }

    const dealtHands: Hands = { 0: bottom, 1: left, 2: top, 3: right };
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
          <TopPlayer hand={hands['2']} score={scores['2']} onPress={(): void => handlePlayerChoice(2)} />
          <View style={s.c_middle}>
            <LeftPlayer hand={hands['1']} score={scores['1']} onPress={(): void => handlePlayerChoice(1)} />
            <RightPlayer hand={hands['3']} score={scores['3']} onPress={(): void => handlePlayerChoice(3)} />
          </View>
          <UserPlayer hand={hands['0']} score={scores['0']} chosenPlayerCard={chosenPlayerCard} onPress={handlePlayerCardChoice} />
        </View>
      </View>
    </Screen>
  );
};

const s = StyleSheet.create({
  c: {
    height: WINDOW_HEIGHT,
    width: WINDOW_WIDTH,
  },
  c_middle: {
    flex: 1,
    flexDirection: 'row',
  },
  chars: {
    // ...border(),
    flex: 1,
  },
});
