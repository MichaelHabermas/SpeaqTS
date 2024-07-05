import { assets } from '@/assets';
import { Screen } from '@/components/Screen';
import { CommencementModal } from '@/components/speechBubbles/CommencementModal';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { closers } from '@/data/incidentals/closers';
import { ScreenName } from '@/ts/enums/ScreenName';
import { IGameCard } from '@/ts/interfaces/ICard';
import { WINDOW_HEIGHT, WINDOW_WIDTH } from '@/utils/constants';
import { deckShuffle, getRandomArrayElement, shuffler } from '@/utils/gameLogic';
import { useRouter } from 'expo-router';
import { capitalize, cloneDeep } from 'lodash';
import { ReactElement, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { UserPlayer } from './UserPlayer';
import { RightPlayer } from './RightPlayer';
import { LeftPlayer } from './LeftPlayer';
import { TopPlayer } from './TopPlayer';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { go_fish_levels } from '@/data/go_fish_levels';
import { characters } from '@/data/characters';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { GenderType } from '@/ts/enums/GenderType';
import { keysOf } from '@/ts/types/utils';
import { IGoFishLevelMap } from '@/ts/types/GoFish';

type Player = 0 | 1 | 2 | 3;
type Hands = Record<Player, IGameCard[]>;
type Scores = Record<Player, number>;

const OPPONENT_ORDER = [0, 1, 2, 3] as const;
const FULL_HAND_LENGTH = 6;

const isCardInHand = (card: IGameCard, hand: IGameCard[]): boolean => hand.some(({ cardText }) => cardText === card.cardText);
const isHandFull = (hand: IGameCard[]): boolean => hand.length === FULL_HAND_LENGTH;
const canAddCardToHand = (card: IGameCard, hand: IGameCard[]): boolean => !isCardInHand(card, hand) && !isHandFull(hand);

const getInitialChars = (playerChar: ICharacter): ICharacter[] => {
  const unusedChars: ICharacter[] = characters.filter((char) => char.id !== playerChar.id);
  const shuffledChars: ICharacter[] = shuffler(unusedChars);
  return shuffledChars.slice(0, 3);
};

export const GoFish = (): ReactElement => {
  const router = useRouter();
  const { userProfile, gameSettings } = useAppContext();
  const { currentDeck } = useGameContext();

  const { currentDeckName, currentLevel } = gameSettings;
  const { languageToLearn, playerChar } = userProfile;

  // maybe make this populate on initial render with useEffect (or make ref)
  const [npcs] = useState<ICharacter[]>(getInitialChars(playerChar));
  const [hands, setHands] = useState<Hands>({ 0: [], 1: [], 2: [], 3: [] });
  const [scores, setScores] = useState<Scores>({ 0: 0, 1: 0, 2: 0, 3: 0 });
  const [currPlayerTurn, setCurrPlayerTurn] = useState<Player>(0);
  const [chosenPlayerCard, setChosenPlayerCard] = useState<IGameCard | null>(null);
  const [reqRes, setReqRes] = useState<{ req: string; res: string }>({ req: '', res: '' });
  const [isClosersOpen, setIsClosersOpen] = useState<boolean>(false);

  if (!currentDeckName || !currentLevel || !languageToLearn) {
    throw new Error('Game improperly set up: Go Fish');
  }

  /** Create deck with 2 of each card */
  const fishDeck = [...cloneDeep(currentDeck), ...cloneDeep(currentDeck)];
  const { levels, requests, responses, req_res_map }: IGoFishLevelMap = go_fish_levels[languageToLearn];
  const fishLevel = levels[currentLevel];

  const getReqKey = (): string => getRandomArrayElement(keysOf(fishLevel));

  const getRequest = (card: IGameCard, reqIndex: string): string => {
    const { gender, cardText } = card;
    const req = requests[reqIndex];
    const pre = req.pre[gender];
    const post = getRandomArrayElement(req.post[gender] ?? req.post[GenderType.N]);
    console.log(`${pre} ${cardText}${post}`);
    return capitalize(`${pre} ${cardText}${post}`);
  };

  const getResponse = (card: IGameCard, reqIndex: string): string => {
    const { gender, cardText } = card;
    const { pre, post, addItem } = responses[reqIndex];
    console.log(capitalize(`${pre[gender]}${addItem ? ' ' + cardText : ''}${getRandomArrayElement(post[gender])}`));
    return capitalize(`${pre[gender]}${addItem ? ' ' + cardText : ''}${getRandomArrayElement(post[gender])}`);
  };

  const updateReqRes = (card: IGameCard) => {
    const reqIndex = getReqKey();
    setReqRes({ req: getRequest(card, reqIndex), res: getResponse(card, reqIndex) });
  };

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
    router.navigate(screen);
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
    updateReqRes(chosenCard);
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
      {/* {isClosersOpen ? <CommencementModal incidentals={closers} isOpen={isClosersOpen} /> : <></>} */}
      <View style={s.c}>
        <View accessibilityLabel={'Characters'} style={s.chars}>
          <TopPlayer char={npcs[1]} hand={hands['2']} score={scores['2']} onPress={(): void => handlePlayerChoice(2)} />

          <View style={s.c_middle}>
            <LeftPlayer char={npcs[0]} hand={hands['1']} score={scores['1']} onPress={(): void => handlePlayerChoice(1)} />
            <RightPlayer char={npcs[2]} hand={hands['3']} score={scores['3']} onPress={(): void => handlePlayerChoice(3)} />
          </View>

          <UserPlayer char={playerChar} hand={hands['0']} score={scores['0']} chosenPlayerCard={chosenPlayerCard} onPress={handlePlayerCardChoice} />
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
    flex: 1,
  },
});
