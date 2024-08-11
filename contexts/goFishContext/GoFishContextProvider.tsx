import { assets } from '@/assets';
import { createContext, ReactElement, useContext, useEffect, useRef, useState } from 'react';
import { useAppContext } from '../appContext/AppContextProvider';
import { IGoFishContext } from './IGoFishContext';
import { Hands, Scores, Player } from '@/components/game/GoFish/types';
import { IGameCard } from '@/ts/interfaces/ICard';
import { IGameCharacter } from '@/ts/interfaces/ICharacter';
import { deckShuffle, getRandomArrayElement, shuffler } from '@/utils/gameLogic';
import { go_fish_levels } from '@/data/go_fish_levels';
import { GenderType } from '@/ts/enums/GenderType';
import { IGoFishLevelMap, RecResLevel } from '@/ts/types/GoFish';
import { keysOf } from '@/ts/types/utils';
import { cloneDeep, capitalize } from 'lodash';
import { useGameContext } from '../gameContext/GameContextProvider';
import { ICommencementChars } from '@/ts/interfaces/ICommencementChars';

const OPPONENT_ORDER = [0, 1, 2, 3] as const;
const FULL_HAND_LENGTH = 6;

const isCardInHand = (card: IGameCard, hand: IGameCard[]): boolean => hand.some(({ cardText }) => cardText === card.cardText);
const isHandFull = (hand: IGameCard[]): boolean => hand.length === FULL_HAND_LENGTH;
const canAddCardToHand = (card: IGameCard, hand: IGameCard[]): boolean => !isCardInHand(card, hand) && !isHandFull(hand);

const getInitialChars = (playerChar: IGameCharacter, gameChars: IGameCharacter[]): IGameCharacter[] => {
  const unusedChars: IGameCharacter[] = gameChars.filter((char) => char.id !== playerChar.id);
  const shuffledChars: IGameCharacter[] = shuffler(unusedChars);
  return shuffledChars.slice(0, 3);
};

const GoFishContext = createContext<IGoFishContext>({} as IGoFishContext);

const useProvideGoFish = (): IGoFishContext => {
  const { userProfile, gameSettings, gameChars } = useAppContext();
  const { currentDeck, endCurrentGamePlay } = useGameContext();

  const { currentDeckName, currentLevel } = gameSettings;
  const { languageToLearn, playerChar } = userProfile;

  // const [goFishData, goFishDispatch] = useReducer(goFishReducer, defaultGoFishData);

  // make a reducer for these? and combine the players?
  const [npcs] = useState<IGameCharacter[]>(getInitialChars(playerChar, gameChars));
  const [hands, setHands] = useState<Hands>({
    0: [{ cardText: 'test', id: '99', gender: GenderType.M, isFlipped: false, image: assets.cards.otherCards.cBack }],
    1: [],
    2: [],
    3: [],
  });
  const [scores, setScores] = useState<Scores>({ 0: 0, 1: 0, 2: 0, 3: 0 });
  const [currPlayerTurn, setCurrPlayerTurn] = useState<Player>(0);
  const [chosenCard, setChosenCard] = useState<IGameCard | null>(null);

  // first: Requester; second: Responder
  // const [speechChars, setSpeechChars] = useState<ICommencementChars>({ first: { char: playerChar, text: '' }, second: { char: playerChar, text: '' } });
  const [speechChars, setSpeechChars] = useState<ICommencementChars | null>(null);
  const responseRef = useRef<'y' | 'n'>('n');

  const [isClosersOpen, setIsClosersOpen] = useState<boolean>(false);
  const [isSpeechOpen, setIsSpeechOpen] = useState<boolean>(false);

  if (!currentDeckName || !currentLevel || !languageToLearn) {
    throw new Error('Game improperly set up: Go Fish Context');
  }

  const { levels, requests, responses, req_res_map }: IGoFishLevelMap = go_fish_levels[languageToLearn];
  const fishLevel: RecResLevel = levels[currentLevel];

  const dealCards = (): void => {
    // Create deck with 2 of each card
    const fishDeck = [...cloneDeep(currentDeck), ...cloneDeep(currentDeck)];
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

  const isGameOver = (): boolean => {
    const numberOfCardsInPlay: number = Object.values(hands).reduce((acc, hand) => acc + hand.length ?? 0, 0);
    return numberOfCardsInPlay <= 0;
  };

  const handleGameOver = (): void => {
    // need?
    if (isClosersOpen) {
      return;
    }

    setIsClosersOpen(true);
    const baseScores: number[] = Object.values(scores);
    const playerScore = scores['0'];

    if (Math.max(...baseScores) <= playerScore) {
      // TODO: Player wins
    } else {
      // TODO: Player loses
    }
  };

  // Why to string? Why type not infer correctly?
  const getReqKey = (): string => getRandomArrayElement(keysOf(fishLevel)).toString();

  const getRequest = (card: IGameCard, reqIndex: string): string => {
    const { gender, cardText } = card;
    const req = requests[reqIndex];
    const pre = req.pre[gender] ?? req.pre[GenderType.N];
    const post = getRandomArrayElement([...(req.post[gender] ?? req.post[GenderType.N])]);
    return capitalize(`${pre}${pre ? ' ' : ''}${cardText}${post}`);
  };

  const getResponse = (card: IGameCard, reqIndex: string): string => {
    const { gender, cardText } = card;
    const { pre, post, addItem } = responses[responseRef.current][reqIndex];
    const preOption = pre[gender] ?? pre[GenderType.N];
    const postOptions = post[gender] ?? post[GenderType.N];
    return capitalize(`${preOption}${addItem ? cardText : ''}${getRandomArrayElement([...postOptions])}`);
  };

  const updateSpeechChars = (card: IGameCard, opponent: Player) => {
    const reqIndex = getReqKey();
    const currentRequester = currPlayerTurn === 0 ? playerChar : npcs[currPlayerTurn - 1];
    const currentResponder = opponent === 0 ? playerChar : npcs[opponent - 1];
    const req = getRequest(card, reqIndex);
    const res = getResponse(card, reqIndex);
    setSpeechChars({ first: { char: currentRequester, text: req }, second: { char: currentResponder, text: res } });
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

  const handleFoundPair = (): void => {
    if (responseRef.current === 'y' && chosenCard && speechChars) {
      const secondId = speechChars.second.char.id;
      const opponent = secondId === playerChar.id ? 0 : npcs.findIndex(({ id }) => id === secondId) + 1;

      setHands((prev) => {
        const newHands = cloneDeep(prev);
        newHands[currPlayerTurn] = newHands[currPlayerTurn].filter(({ id }) => id !== chosenCard.id);
        newHands[opponent] = newHands[opponent].filter(({ id }) => id !== chosenCard.id);
        return newHands;
      });
      setScores((prev) => ({ ...prev, [currPlayerTurn]: prev[currPlayerTurn] + 1 }));
    }
    setChosenCard(null);
  };

  const updateResponseType = (isPaired: boolean): void => {
    responseRef.current = isPaired ? 'y' : 'n';
  };

  const handlePlayerChoice = (player: 1 | 2 | 3): void => {
    // TODO: Add incidental for no player cards choice?
    if (currPlayerTurn !== 0 || !chosenCard || !hands[player]?.length) {
      return;
    }

    const foundPair: IGameCard | undefined = hands[player].find(({ id }) => id === chosenCard.id);
    updateResponseType(!!foundPair);
    updateSpeechChars(chosenCard, player);
  };

  const handleNpcTurn = (): void => {
    if (!hands[currPlayerTurn]?.length) {
      updateTurn();
      return;
    }

    const chosenCard: IGameCard = getRandomArrayElement(hands[currPlayerTurn]);
    setChosenCard(chosenCard);
    const acceptableOpponents: Player[] = [...OPPONENT_ORDER].filter((p) => p !== currPlayerTurn && hands[p].length > 0);
    const opponent: Player = getRandomArrayElement(acceptableOpponents);
    const foundPair: IGameCard | undefined = hands[opponent].find(({ id }) => id === chosenCard.id);
    updateResponseType(!!foundPair);
    updateSpeechChars(chosenCard, opponent);
  };

  const handleEndTurn = (): void => {
    setIsSpeechOpen(false);
    handleFoundPair();
    setSpeechChars(null);
    updateTurn();
  };

  useEffect(() => {
    dealCards();
  }, []);

  useEffect(() => {
    if (currPlayerTurn !== 0) {
      handleNpcTurn();
    } else if (!hands[currPlayerTurn]?.length) {
      updateTurn();
    }
  }, [currPlayerTurn]);

  useEffect(() => {
    if (isClosersOpen) {
      endCurrentGamePlay();
    }
  }, [isClosersOpen]);

  useEffect(() => {
    if (speechChars) {
      setIsSpeechOpen(true);
    }
  }, [speechChars]);

  return {
    npcs,
    hands,
    scores,
    speechChars,
    handlePlayerChoice,
    chosenCard,
    setChosenCard,
    isSpeechOpen,
    isClosersOpen,
    currPlayerTurn,
    handleEndTurn,
  };
};

export function useGoFishContext(): IGoFishContext {
  return useContext(GoFishContext);
}

export function ProvideGoFishContext({ children }): ReactElement {
  const contextValue: IGoFishContext = useProvideGoFish();
  return <GoFishContext.Provider value={contextValue}>{children}</GoFishContext.Provider>;
}
