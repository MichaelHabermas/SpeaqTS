import React, {ReactNode, useContext} from 'react';
import { Text, StyleSheet } from 'react-native';
import {IAppContext} from '../contexts/appContext/IAppContext';
import AppContext from '../contexts/appContext/appContext';
// import {
// 	useFonts,
// 	AlfaSlabOne_400Regular,
// } from '@expo-google-fonts/alfa-slab-one';
// import { BowlbyOneSC_400Regular } from '@expo-google-fonts/bowlby-one-sc';

export enum Font {
	alfa = 'AlfaSlabOne_400Regular',
	bowlby = 'BowlbyOneSC_400Regular',
}

interface IAppText {
	children: ReactNode;
	fontFam?: Font,
	style?: any,
}

const AppText = (props: IAppText): JSX.Element => {
	const { children, fontFam = Font.alfa, style } = props;
	const {styles} = useContext<IAppContext>(AppContext);

	// I think this is now handled elsewhere, near the top, but gets an error
	// const [fontsLoaded] = useFonts({
	// 	AlfaSlabOne_400Regular,
	// 	BowlbyOneSC_400Regular,
	// });

	return (
		<Text
			numberOfLines={4}
			style={[
				styles.base_text,
				style,
				{ fontFamily: fontFam },
			]}
		>
			{children}
		</Text>
	);
}

export default AppText;
