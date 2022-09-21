import {ImageStyle, Platform, StyleSheet, TextStyle, ViewStyle} from 'react-native';
import { ITheme, useTheme } from './themes';
import Constants from 'expo-constants';
import MenuButton from '../../components/MenuButton';
import GameCardsContainer from "../../components/GameCardsContainer";
// import { startScreen, gameOverScreen, gamePlayScreen } from '../screenStyles';

export type StyleSheetTypes = ViewStyle | TextStyle | ImageStyle;
// export interface IStyles extends Record<string, StyleSheetTypes>{}

const centered: StyleSheetTypes = {
  alignItems: 'center',
  justifyContent: 'center',
}
const flex_centered: StyleSheetTypes = {
  ...centered,
  flex: 1,
}
const fullSize: StyleSheetTypes = {
  height: '100%',
  width: '100%',
}

// TODO: fix this
export const useStyles = () => {
  const theme: ITheme = useTheme();
  const {baseUnit, font, spacing, color} = theme;

  return StyleSheet.create({
    // ...gamePlayScreen,

    // ...startScreen,
    logo: {
      ...centered,
      marginBottom: '30%',
      marginTop: '45%',
    },
    startScreen: {
      alignItems: 'center',
      flex: 1,
      ...fullSize,
    },

    // ...gameOverScreen,
    gameOverTextContainer: {
      // flexDirection: 'column',
      ...flex_centered,
    },
    gameOverText: {
      fontSize: font.L,
      marginVertical: spacing.M,
    },

    // ...userProfileScreen,
    genderButtons: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      width: '100%',
    },
    genderHelp: {
      ...fullSize,
      resizeMode: 'contain',
    },
    genderInfoButton: {
      backgroundColor: color.gold,
      borderRadius: 13,
      height: 26,
      position: 'absolute',
      right: -20,
      top: 0,
      width: 26,
    },
    languageField: {
      width: '80%',
    },
    languageSelector: {
      width: '100%',
    },
    optionsContainer: {
      position: 'absolute',
      bottom: 10,
      height: '75%',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    saveContainer: {
      ...centered,
      height: '27%',
    },
    optionContainer: {
      alignItems: 'center',
    },
    optionText: {
      color: color.white,
      fontSize: font.L,
    },
    saveButton: {
      width: '100%',
    },
    centeredView: {
      ...flex_centered,
      marginTop: 22,
    },
    modalView: {
      margin: baseUnit*2,
      backgroundColor: color.gorse,
      borderRadius: baseUnit*2,
      padding: 15,
      alignItems: 'center',
      shadowColor: color.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    button: {
      borderRadius: baseUnit*2,
      padding: baseUnit,
      elevation: 2,
    },
    buttonOpen: {
      backgroundColor: color.shocking_pink,
    },
    buttonClose: {
      backgroundColor: color.dodger_blue,
    },
    textStyle: {
      color: color.white,
      fontWeight: 'bold',
      textAlign: 'center',
      fontSize: baseUnit*2,
      paddingHorizontal: baseUnit,
    },
    modalText: {
      marginBottom: baseUnit*1.5,
      fontSize: baseUnit*3,
    },

    // screen
    background: {
      ...flex_centered,
      width: '100%',
    },
    screen: {
      paddingTop: Constants.statusBarHeight,
      flex: 1,
      width: '100%',
    },
    view: {
      flex: 1,
    },

    // button Main
    mainButton: {
      ...centered,
      backgroundColor: color.gold,
      borderRadius: baseUnit,
      marginVertical: baseUnit,
      padding: 3,
      shadowColor: color.black,
      shadowOffset: {
        width: 2,
        height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 8,
    },
    text: {
      color: color.light_blue,
      fontSize: baseUnit*5,
      paddingLeft: baseUnit*9,
      paddingRight: baseUnit*9,
      textShadowColor: color.black_transparent,
      textShadowOffset: {
        height: 0,
        width: 0,
      },
      textShadowRadius: 0,
    },

    // base text element (in appText)
    base_text: {
      color: color.white,
      textShadowColor: 'rgba(0, 0, 0, 0.25)',
      textShadowOffset: {
        width: 2,
        height: 2,
      },
      textShadowRadius: 8,
    },

    // deckOption
    container: {
      borderRadius: 15,
      height: 70,
      justifyContent: 'center',
      marginBottom: baseUnit,
      width: '100%',
    },
    notSelectedContainer: {
      backgroundColor: color.white,
    },
    selectedContainer: {
      backgroundColor: color.gold,
      position: 'absolute',
      shadowColor: color.black,
      shadowOffset: {
        width: 4,
        height: 4,
      },
      shadowOpacity: 0.2,
      shadowRadius: 5,
    },
    deckOptionText: {
      color: color.light_blue,
      fontSize: font.L,
      paddingHorizontal: baseUnit,
      textAlign: 'center',
      textShadowColor: color.black_transparent,
      textShadowOffset: {
        height: 0,
        width: 0,
      },
      textShadowRadius: 0,
    },

    // levelOption
    levelOptionContainer: {
      borderRadius: baseUnit*1.5,
      height: baseUnit*15,
      marginRight: baseUnit,
      marginBottom: baseUnit,
      width: baseUnit*10.5,
    },
    levelOptionNotSelectedContainer: {
      backgroundColor: color.white
    },
    levelOptionSelectedContainer: {
      backgroundColor: color.gold,
      position: 'absolute',
      shadowColor: color.black,
      shadowOffset: {
        width: 4,
        height: 4,
      },
      shadowOpacity: 0.2,
      shadowRadius: baseUnit/2,
    },
    levelOptionText: {
      color: color.light_blue,
      fontSize: baseUnit*6,
      textAlign: 'center',
      textShadowColor: color.black_transparent,
      textShadowOffset: {
        width: 0,
        height: 0,
      },
      textShadowRadius: 0,
      width: '100%',
    },

    // optionsResetScreen
    buttonText: {
      ...centered,
      color: color.light_blue,
      fontSize: 30,
      textShadowColor: color.black_transparent,
      textShadowOffset: {
        height: 0,
        width: 0,
      },
      textShadowRadius: 0,
    },
    message: {
      color: color.white,
      fontSize: 50,
      lineHeight: 60,
      marginTop: 30,
      marginBottom: 20,
      paddingTop: 20,
      textAlign: 'center',
      width: '90%',
    },
    subMessage: {
      color: color.gold,
      fontSize: 19,
      marginBottom: 70,
      textAlign: 'center',
      width: '90%',
    },
    optionsScreen: {
      alignItems: 'center',
      width: '100%',
    },

    // optionsScreen
    optionsScreenMessage: {
      color: color.white,
      fontSize: 60,
      lineHeight: 60,
      marginTop: 80,
      paddingTop: 20,
      textAlign: 'center',
    },
    optionsScreenSubMessage: {
      color: color.gold,
      fontSize: 19,
      marginBottom: 100,
      textAlign: 'center',
    },

    // helpMenuItem
    helpMenuItemContainer: {
      alignItems: 'center',
      flexDirection: 'row',
      height: 150,
      justifyContent: 'space-between',
      width: '100%',
    },
    helpMenuItemText: {
      color: color.white,
      fontSize: 25,
    },
    textContainer: {
      height: '100%',
      justifyContent: 'center',
      width: '70%',
    },
    card: {
      height: '100%',
      marginRight: 10,
      shadowColor: color.black,
      shadowOffset: {
        width: 2,
        height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 3,
      transform: [{ rotate: '10deg' }],
      width: '25%',
    },
    cardImage: {
      ...fullSize,
      position: 'absolute',
      resizeMode: 'contain',
    },

    // levelSelectionScreen
    club: {
      position: 'absolute',
    },
    selections: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-evenly',
    },
    selectionItem: {
      color: color.white,
      fontSize: 40,
    },
    menuButtonContainer: {
      ...centered,
    },

    // optionsButton
    optionsButtonContainer: {
      ...centered,
      backgroundColor: color.white,
      borderRadius: 50,
      height: 60,
      width: 160,
    },
    optionsButtonSelectedContainer: {
      position: 'absolute',
      backgroundColor: color.gold,
      shadowColor: color.black,
      shadowOffset: {
        width: 3,
        height: 3,
      },
      shadowOpacity: 0.2,
      shadowRadius: 3,
    },
    optionsButtonText: {
      color: color.light_blue,
      fontSize: 30,
      textShadowColor: color.black_transparent,
      textShadowOffset: {
        height: 0,
        width: 0,
      },
      textShadowRadius: 0,
    },

    // screenHeader
    screenHeaderContainer: {
      alignItems: 'center',
      width: '100%',
    },
    buttonPos: {
      position: 'absolute',
    },
    headerText: {
      color: color.gold,
      fontSize: 60,
      lineHeight: 55,
      paddingTop: 40,
      textAlign: 'center',
      width: '80%',
    },
    leftButton: {
      top: 0,
      left: 20,
    },
    rightButton: {
      top: 0,
      right: 20,
    },

    // vertScrollSelector
    vertScrollSelectorContainer: {
      backgroundColor: color.white,
      borderRadius: 50,
      height: 60,
      justifyContent: 'center',
      width: 100,
    },
    indicator: {
      position: 'absolute',
      alignSelf: 'center'
    },
    option: {
      ...centered,
      backgroundColor: 'transparent',
      marginHorizontal: 5,
      width: 190,
    },
    vertScrollSelectorOptionText: {
      color: color.light_blue,
      fontSize: font.L,
      textShadowColor: color.black_transparent,
      textShadowOffset: {
        height: 0,
        width: 0,
      },
      textShadowRadius: 0,
    },

    // helpScreen
    helpScreenContainer: {
      alignSelf: "center",
      bottom: 0,
      height: "90%",
      marginBottom: Platform.OS === "ios" ? -35 : 0, // TODO: fix all these with Constants
      position: "absolute",
      width: "90%",
    },
    helpScreenSubContainer: {
      height: "100%",
      width: "100%",
    },
    helpScreenScreen: {
      width: "100%",
    },

    // deckSelectionContainer
    deckSelectionContainerContainer: {
      alignSelf: "center",
      bottom: 0,
      height: "70%",
      marginBottom: Platform.OS === "ios" ? -35 : 0,
      position: "absolute",
      width: "80%",
    },
    deckSelectionContainerSubContainer: {
      height: "100%",
      width: "100%",
    },

    // gameCard
    gameCardContainer: {
      height: "25%",
      paddingHorizontal: 1,
      shadowColor: "#000",
      shadowOffset: {
        width: 2,
        height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 3,
      width: "33%",
    },
    // need this for the non-animated build
    gameCardCard: {
      height: "100%",
      position: "absolute",
      resizeMode: "contain",
      width: "100%",
    },
    // need these for the animated build
    gameCardCardFront: {
      position: "absolute",
      backfaceVisibility: "hidden",
    },

    // gameCardsContainer
    gameCardsContainerContainer: {
      alignSelf: "center",
      alignItems: "center",
      flexDirection: "row",
      flexWrap: "wrap",
      height: "70%",
      justifyContent: "space-between",
      width: "75%",
    },

    // levelSelectionContainer
    levelSelectionContainerContainer: {
      alignSelf: "center",
      bottom: 0,
      height: "70%",
      left: "10%", // TODO: fix with Constants (width of screen - width of container / 2) (unless this works)
      marginBottom: Platform.OS === "ios" ? -35 : 0, // TODO: fix all these with Constants
      position: "absolute",
      width: "90%",
    },
    levelSelectionContainerSubContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      height: "100%",
      width: "100%",
    },

    // navButton
    navButtonOverContainer: {
      height: 69,
      shadowColor: "#000",
      shadowOffset: {
        width: 2,
        height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 3,
      width: 69,
    },
    navButtonContainer: { borderRadius: 35 },
    icon: {
      height: "100%",
      width: "100%",
    },

    // navButtonSection
    navButtonSectionButtonsContainer: {
      alignItems: "center",
      flexDirection: "row",
      height: "100%",
      justifyContent: "space-evenly",
      width: "100%",
    },
    navButtonSectionContainer: {
      alignSelf: "center",
      bottom: 0,
      height: "20%",
      position: "absolute",
      width: "90%",
    },
    navButtonSectionNavButton: {
      borderRadius: 50,
    },
    navButtonSectionNavButtonPos: {
      height: 100,
      shadowOffset: {
        width: 3,
        height: 3,
      },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      width: 100,
    },

    // speechBubble
    speaker: {
      alignSelf: "center",
      bottom: 0,
      height: 170,
      marginBottom: Platform.OS === "ios" ? -40 : 0, // adjust to Constant
      position: "absolute",
      width: "100%",
    },
    speakerImage: {
      height: "100%",
      resizeMode: "contain",
      width: "100%",
    },
    speakerTextContainer: {
      alignItems: "center",
      alignSelf: "center",
      flex: 1,
      height: "56%",
      justifyContent: "center",
      position: "absolute",
      top: -3,
      width: "96%",
    },
    speakerText: {
      // TODO: make font size change dynamically for 2 or 3 lines of text
      // fontSize: 22, // ~ Max for 3 lines of text
      // lineHeight: 29, // ~ Max for 3 lines of text
      fontSize: 30, // ~ Max for 1- 2 lines of text
      lineHeight: 40, // ~ Max for 1 - 2 lines of text
      textAlign: "center",
    },

    // streakTracker
    streakContainer: {
      alignSelf: "center",
      backgroundColor: "red",
      borderRadius: 40,
      marginBottom: 20,
      marginTop: 30,
      paddingHorizontal: 30,
      paddingVertical: 5,
    },
    streakText: {
      fontSize: 25,
      textAlign: "center",
    },
  });

};
