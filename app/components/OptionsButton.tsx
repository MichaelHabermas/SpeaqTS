import React, {useContext} from 'react';
import { Pressable, View } from 'react-native';
import Text, {Font} from '../components/Text';
import {IAppContext} from '../contexts/appContext/IAppContext';
import AppContext from '../contexts/appContext/appContext';

interface IOptionsButton {
	isSelected?: boolean,
	onPress: any,
	btnText: string;
	style?: any,
}

const OptionsButton = (props: IOptionsButton): JSX.Element => {
	const { isSelected = false, onPress, style, btnText = 'TEST' } = props;
	const { styles } = useContext<IAppContext>(AppContext);

	return (
		<>
			<Pressable onPress={onPress}>
				<View style={[styles.optionsButtonContainer, style]}>
					<Text fontFam={Font.alfa} style={styles.optionsButtonText}>
						{btnText}
					</Text>
					{isSelected && (
						<View style={[styles.optionsButtonContainer, styles.optionsButtonSelectedContainer, style]}>
							<Text fontFam={Font.alfa} style={styles.optionsButtonText}>
								{btnText}
							</Text>
						</View>
					)}
				</View>
			</Pressable>
		</>
	);
}

export default OptionsButton;
