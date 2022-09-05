import React, {useContext, useEffect, useState} from "react";
import { Image, Modal, Pressable, StyleSheet, TouchableOpacity, View } from "react-native";
import ButtonMain from "../components/ButtonMain";
import defaultStyles from "../config/styles";
import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import OptionsButton from "../components/OptionsButton";
import Text from "../components/Text";
import VertScrollSelector from "../components/VertScrollSelector";
import { IScreenNavigationProps } from "./screenTypes";
import { AvailableLanguages, Gender, IAppContext, ScreenName } from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

// TODO: will need to get this from the data
const scrollOptions: AvailableLanguages[] = [
	AvailableLanguages.English,
	AvailableLanguages.Spanish,
	AvailableLanguages.French,
	AvailableLanguages.Italian,
	AvailableLanguages.German,
	AvailableLanguages.Russian,
];

const UserProfileScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {

	const { profileCreated, setProfileCreated, userProfile, setUserProfile } =
		useContext<IAppContext>(AppContext);

	const isUserFemale: boolean = userProfile.gender === Gender.Female;

	const [modalVisible, setModalVisible] = useState<boolean>(false);

	// useEffect(() => {
	// 	setUserProfile({
	// 		gender: gender,
	// 		userLanguage: userLanguage,
	// 		languageToLearn: null,
	// 	});
	// }, []);

	const handleSelectGender = (gender: Gender): void => {
		if (gender !== userProfile.gender) {
			setUserProfile({
				...userProfile,
				gender: gender,
			});
		}
	};

	const handleSaveProfile = (): void => {
		navigation.navigate(ScreenName.LevelSelect);
	};

	return (
		<Screen screen={true} style={styles.screen}>
			<Modal
				animationType="slide"
				transparent={true}
				visible={modalVisible}
				onRequestClose={() => {
					setModalVisible(!modalVisible);
				}}
			>
				<View style={styles.centeredView}>
					<View style={styles.modalView}>
						<Text style={styles.modalText}>
							Some languages affect the words or conjugations they use depending
							on the gender of the speaker and/or the responder.
						</Text>
						<Pressable
							style={[styles.button, styles.buttonClose]}
							onPress={() => setModalVisible(!modalVisible)}
						>
							<Text style={styles.textStyle}>Close</Text>
						</Pressable>
					</View>
				</View>
			</Modal>
			<ScreenHeader
				navLeft={() => navigation.goBack()}
				navLeftIcon={require("../assets/buttons/back_icon_dark.png")}
				showRightButton={false}
				title="User Profile"
				titleOffset={20}
			/>
			<View style={styles.optionsContainer}>
				<View style={styles.optionLabel}>
					<Text style={styles.optionText} fontFam="bowlby">
						Gender
					</Text>
					<TouchableOpacity
						onPress={() => {
							// TODO: insert modal for gender info
							setModalVisible(!modalVisible);
						}}
						style={styles.genderInfoButton}
					>
						<Image
							style={styles.genderHelp}
							source={require("../assets/buttons/help_icon_light.png")}
						/>
					</TouchableOpacity>
				</View>

				<View style={styles.genderButtons}>
					<OptionsButton
						isSelected={isUserFemale}
						onPress={() => handleSelectGender(Gender.Female)}
						btnText={'Female'}
					/>
					<OptionsButton
						isSelected={!isUserFemale}
						onPress={() => handleSelectGender(Gender.Male)}
						btnText={'Male'}
					/>
				</View>
			</View>

			{/* TODO: create selection for user's known language */}

			<View style={styles.optionsContainer}>
				<View style={styles.optionLabel}>
					<Text style={styles.optionText} fontFam="bowlby">
						Learning
					</Text>
				</View>
				<View style={styles.languageField}>
					<VertScrollSelector
						scrollOptions={scrollOptions}
						style={styles.languageSelector}
						setNewProfile={setUserProfile}
						profile={userProfile}
					/>
				</View>
			</View>

			{userProfile.languageToLearn &&
				<ButtonMain
					// TODO: make conditional work again
					onPress={handleSaveProfile}
					style={styles.saveButton}
					title="Save"
				/>
			}
		</Screen>
	);
}

const styles = StyleSheet.create({
	screen: {},
	genderButtons: {
		flexDirection: "row",
		justifyContent: "space-evenly",
		width: "100%",
	},
	genderHelp: {
		height: "100%",
		resizeMode: "contain",
		width: "100%",
	},
	genderInfoButton: {
		backgroundColor: defaultStyles.colors.gold,
		borderRadius: 13,
		height: 26,
		position: "absolute",
		right: -20,
		top: 0,
		width: 26,
	},
	languageField: {
		width: "80%",
	},
	languageSelector: {
		width: "100%",
	},
	optionsContainer: {
		alignItems: "center",
		marginVertical: 30,
	},
	optionLabel: {},
	optionText: {
		color: defaultStyles.colors.white,
		fontSize: 50,
	},
	saveButton: {
		marginTop: 80,
		width: "100%",
	},
	centeredView: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		marginTop: 22,
	},
	modalView: {
		margin: 20,
		backgroundColor: "#FFEB5C",
		borderRadius: 20,
		padding: 15,
		alignItems: "center",
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.25,
		shadowRadius: 4,
		elevation: 5,
	},
	button: {
		borderRadius: 20,
		padding: 10,
		elevation: 2,
	},
	buttonOpen: {
		backgroundColor: "#F194FF",
	},
	buttonClose: {
		backgroundColor: "#2196F3",
	},
	textStyle: {
		color: "white",
		fontWeight: "bold",
		textAlign: "center",
		fontSize: 20,
		paddingHorizontal: 10,
	},
	modalText: {
		marginBottom: 15,
		// textAlign: "center",
		fontSize: 30,
	},
});

export default UserProfileScreen;
