import React, {useContext} from "react";
import { View, StyleSheet } from "react-native";
import GameCard from "./GameCard";
import {IAppContext, ICard} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

interface IGameCardsContainer {
	deck: ICard[];
	handleCardTap: any; // TODO: fix this should be a function type
}

const GameCardsContainer = (props: IGameCardsContainer): JSX.Element => {
	const { styles } = useContext<IAppContext>(AppContext);
	const { deck, handleCardTap } = props;

	return (
		<View style={styles.gameCardsContainerContainer}>
			{deck.map(card => (
				<GameCard
					key={card.id}
					card={card}
					deck={deck}
					handleCardTap={handleCardTap}
				/>
			))}
		</View>
	);
}

export default GameCardsContainer;
