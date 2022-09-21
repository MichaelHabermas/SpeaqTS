import React, { useContext } from "react";
import { View } from "react-native";

import Text from "./Text";
import {IAppContext} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

const StreakTracker = ({ streak = 0 }): JSX.Element => {
	const { styles } = useContext<IAppContext>(AppContext);

	return (
		<View style={styles.streakContainer}>
			<Text style={styles.streakText}>{`Streak: ${streak}`}</Text>
		</View>
	);
}


export default StreakTracker;
