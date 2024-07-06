import { createContext, ReactElement, useContext, useEffect, useRef, useState } from 'react';
import { useAppContext } from '../appContext/AppContextProvider';
import { IGoFishContext } from './IGoFishContext';
import { Hands, Scores, Player } from '@/components/game/GoFish/types';
import { IGameCard } from '@/ts/interfaces/ICard';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { characters } from '@/data/characters';
import { deckShuffle, getRandomArrayElement, shuffler } from '@/utils/gameLogic';
import { go_fish_levels } from '@/data/go_fish_levels';
import { GenderType } from '@/ts/enums/GenderType';
import { IGoFishLevelMap, RecResLevel } from '@/ts/types/GoFish';
import { keysOf } from '@/ts/types/utils';
import { cloneDeep, capitalize } from 'lodash';
import { useGameContext } from '../gameContext/GameContextProvider';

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

const GoFishContext = createContext<IGoFishContext>({} as IGoFishContext);

const useProvideGoFish = (): IGoFishContext => {
  const { userProfile, gameSettings } = useAppContext();
  const { currentDeck, endCurrentGamePlay } = useGameContext();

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
  const responseRef = useRef<'y' | 'n' | null>(null);

  if (!currentDeckName || !currentLevel || !languageToLearn) {
    throw new Error('Game improperly set up: Go Fish Context');
  }

  /** Create deck with 2 of each card */
  const fishDeck = [...cloneDeep(currentDeck), ...cloneDeep(currentDeck)];
  const { levels, requests, responses, req_res_map }: IGoFishLevelMap = go_fish_levels[languageToLearn];
  const fishLevel: RecResLevel = levels[currentLevel];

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

  const getReqKey = (): string => getRandomArrayElement(keysOf(fishLevel));

  const getRequest = (card: IGameCard, reqIndex: string): string => {
    const { gender, cardText } = card;
    const req = requests[reqIndex];
    const pre = req.pre[gender] ?? req.pre[GenderType.N];
    const post = getRandomArrayElement(req.post[gender] ?? req.post[GenderType.N]);
    const cap = capitalize(`${pre} ${cardText}${post}`);
    console.log('getRequest', cap);
    return capitalize(cap);
  };

  const getResponse = (card: IGameCard, reqIndex: string): string => {
    const { gender, cardText } = card;
    // fix me
    console.log('gender', gender);
    const { pre, post, addItem } = responses['y'][reqIndex];
    const preOption = pre[gender] ?? pre[GenderType.N];
    const postOptions = post[gender] ?? post[GenderType.N];
    console.log('1', capitalize(`${preOption}${addItem ? ' ' + cardText : ''}${getRandomArrayElement(postOptions)}`));
    return capitalize(`${preOption}${addItem ? ' ' + cardText : ''}${getRandomArrayElement(postOptions)}`);
  };

  const updateReqRes = (card: IGameCard) => {
    const reqIndex = getReqKey();
    setReqRes({ req: getRequest(card, reqIndex), res: getResponse(card, reqIndex) });
  };

  const isGameOver = (): boolean => {
    const numberOfCardsInPlay: number = Object.values(hands).reduce((acc, hand) => acc + hand.length ?? 0, 0);
    return numberOfCardsInPlay <= 0;
  };

  const handleGameOver = (): void => {
    // if (isClosersOpen) {
    //   return;
    // }
    // setIsClosersOpen(true);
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
    if (!hands[nextPlayer]?.length) {
      updateTurn(nextPlayer);
    } else {
      setCurrPlayerTurn(nextPlayer);
    }
  };

  const handleFoundPair = (opponent: Player, chosenCard: IGameCard): void => {
    setHands((prev) => {
      const newHands = cloneDeep(prev);
      newHands[currPlayerTurn] = newHands[currPlayerTurn].filter(({ id }) => id !== chosenCard.id);
      newHands[opponent] = newHands[opponent].filter(({ id }) => id !== chosenCard.id);
      return newHands;
    });
    setScores((prev) => ({ ...prev, [currPlayerTurn]: prev[currPlayerTurn] + 1 }));
  };

  const handleMissedPair = (): void => {
    responseRef.current = 'n';
  };

  const handlePlayerChoice = (player: 1 | 2 | 3): void => {
    // TODO: Add incidental for no player cards choice?
    if (currPlayerTurn !== 0 || !chosenPlayerCard || !hands[player]?.length) {
      return;
    }

    const foundPair: IGameCard | undefined = hands[player].find(({ id }) => id === chosenPlayerCard.id);

    if (foundPair) {
      //y
      setHands((prev) => {
        const newHands = cloneDeep(prev);
        newHands['0'] = newHands['0'].filter(({ id }) => id !== chosenPlayerCard.id);
        newHands[player] = newHands[player].filter(({ id }) => id !== chosenPlayerCard.id);
        return newHands;
      });
      setScores((prev) => ({ ...prev, '0': prev['0'] + 1 }));
    } else {
      handleMissedPair();
    }

    // TODO: Speech bubbles

    setChosenPlayerCard(null);
    updateTurn();
  };

  const handlePlayerCardChoice = (card: IGameCard): void => {
    setChosenPlayerCard(card);
  };

  const handleNpcTurn = (): void => {
    if (!hands[currPlayerTurn]?.length) {
      updateTurn(currPlayerTurn);
      return;
    }

    const chosenCard: IGameCard = getRandomArrayElement(hands[currPlayerTurn]);
    updateReqRes(chosenCard);
    const acceptableOpponents: Player[] = [...OPPONENT_ORDER].filter((p) => p !== currPlayerTurn && hands[p]?.length > 0);
    const opponent: Player = getRandomArrayElement(acceptableOpponents);
    const foundPair: IGameCard | undefined = hands[opponent].find(({ id }) => id === chosenCard.id);

    if (foundPair) {
      // y
      setHands((prev) => {
        const newHands = cloneDeep(prev);
        newHands[currPlayerTurn] = newHands[currPlayerTurn].filter(({ id }) => id !== chosenCard.id);
        newHands[opponent] = newHands[opponent].filter(({ id }) => id !== chosenCard.id);
        return newHands;
      });
      setScores((prev) => ({ ...prev, [currPlayerTurn]: prev[currPlayerTurn] + 1 }));
    } else {
      handleMissedPair();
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

  useEffect(() => {
    if (isClosersOpen) {
      endCurrentGamePlay();
    }
  }, [isClosersOpen]);

  return { npcs, hands, scores, handlePlayerChoice, chosenPlayerCard, handlePlayerCardChoice, isClosersOpen };
};

export function useGoFishContext(): IGoFishContext {
  return useContext(GoFishContext);
}

export function ProvideGoFishContext({ children }): ReactElement {
  const contextValue: IGoFishContext = useProvideGoFish();
  return <GoFishContext.Provider value={contextValue}>{children}</GoFishContext.Provider>;
}
