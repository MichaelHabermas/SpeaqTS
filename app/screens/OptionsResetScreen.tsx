import React, { useContext } from 'react';
import OptionsButton from '../components/OptionsButton';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import Text, {Font} from '../components/Text';
import { IScreenNavigationProps } from './screenTypes';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext, ScreenName } from '../contexts/appContext/IAppContext';
import { assets } from '../assets';

const OptionsResetScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
	const { resetProfile, styles } = useContext<IAppContext>(AppContext);

	const handleReset = (): void => {
		resetProfile();
		navigation.navigate(ScreenName.Start);
	};

	return (
		<Screen darkScreen style={styles.optionsScreen}>
			<ScreenHeader
				showLeftButton
				navLeft={() => navigation.navigate(ScreenName.Start)}
				navLeftIcon={assets.buttons.backIconDark}
				showTitle
				title={'Options'}
				titleOffset={80}
			/>
			<Text style={styles.message}>{'Reset Profile and Progress?'}</Text>
			<Text fontFam={Font.alfa} style={styles.subMessage}>
				{'WARNING: This will reset all progress and achievements, and cannot be undone.'}
			</Text>
			<OptionsButton
				onPress={handleReset}
				style={styles.buttonText}
				btnText={'RESET'}
			/>
		</Screen>
	);
}

export default OptionsResetScreen;
