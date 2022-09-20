import React, {useContext} from 'react';
import { View } from 'react-native';
import NavButton from './NavButton';
import Text, {Font} from './Text';
import {IAppContext} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

// TODO: do better than 'any'
interface IScreenHeader {
	navLeftIcon?: any;
	navRightIcon?: any;
	navLeft?: any;
	navRight?: any;
	showLeftButton?: boolean;
	showRightButton?: boolean;
	showTitle?: boolean;
	title?: any;
	titleOffset?: any;
}

const ScreenHeader = (props: IScreenHeader): JSX.Element => {
	const {
		navLeftIcon,
		navRightIcon,
		navLeft,
		navRight,
		showLeftButton = true,
		showRightButton = true,
		showTitle = true,
		title,
		titleOffset,
	} = props;

	const { styles } = useContext<IAppContext>(AppContext);

	return (
		<View style={styles.screenHeader}>
			{showTitle && (
				<Text
					style={[styles.headerText, { marginTop: titleOffset }]}
					fontFam={Font.bowlby}
				>
					{title}
				</Text>
			)}
			{showLeftButton && (
				<NavButton
					icon={navLeftIcon}
					onPress={navLeft}
					positionAndSize={[styles.buttonPos, styles.leftButton]}
				/>
			)}
			{showRightButton && (
				<NavButton
					icon={navRightIcon}
					onPress={navRight}
					positionAndSize={[styles.buttonPos, styles.rightButton]}
				/>
			)}
		</View>
	);
}

export default ScreenHeader;
