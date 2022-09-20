import React, {useContext} from 'react';
import {Image, ImageStyle, Pressable, StyleProp, View,} from 'react-native';
import Text, {Font} from '../components/Text';
import {assets} from '../assets';
import {IAppContext} from '../contexts/appContext/IAppContext';
import AppContext from '../contexts/appContext/appContext';

interface IMenuButton {
	chosen: boolean;
	onPress: () => any;
	title: string;
	style?: any;
}

const MenuButton = (props: IMenuButton): JSX.Element => {
	// TODO: use style...? (it is being passed in...)
	const { chosen, onPress, title, style } = props;
	const { styles } = useContext<IAppContext>(AppContext);

	return (
		<Pressable onPress={onPress}>
			<View style={styles.menuButtonContainer}>
				{chosen && (
					<Image
						style={styles.club as StyleProp<ImageStyle>}
						source={assets.menuAssets.orangeClub}
					/>
				)}
				<Text style={styles.selectionItem} fontFam={Font.bowlby}>
					{title}
				</Text>
			</View>
		</Pressable>
	);
}

export default MenuButton;
