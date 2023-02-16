import Constants from 'expo-constants';
import { ImageStyle, Platform, StyleSheet, TextStyle, ViewStyle } from 'react-native';

import { ITheme, useTheme } from './themes';
// import { startScreen, gameOverScreen, gamePlayScreen } from '../screenStyles';

export type StyleSheetTypes = ViewStyle | TextStyle | ImageStyle;
// export interface IStyles extends Record<string, StyleSheetTypes>{}

const theme: ITheme = useTheme();
const { baseUnit, font, spacing, color } = theme;

export const border: StyleSheetTypes = {
    borderStyle: 'solid',
    borderColor: 'red',
    borderWidth: 1,
};
export const centered: StyleSheetTypes = {
    alignItems: 'center',
    justifyContent: 'center',
};
export const flexCentered: StyleSheetTypes = {
    ...centered,
    flex: 1,
};
export const fullSize: StyleSheetTypes = {
    height: '100%',
    width: '100%',
};
export const transparentTextShadow: StyleSheetTypes = {
    textShadowColor: color.black_transparent,
    textShadowOffset: {
        height: 0,
        width: 0,
    },
    textShadowRadius: 0,
};
export const baseContainer: StyleSheetTypes = {
    borderRadius: 15,
    height: 70,
    justifyContent: 'center',
    marginBottom: baseUnit,
    width: '100%',
};
// TODO: fix all these with Constants
export const platformBottom: number = Platform.OS === 'ios' ? -35 : 0;

// TODO: DELETE THIS, by 4/2023
// TODO: type this maybe, maybe StyleProp<StyleSheetTypes>
// export const useStyles = () => {
//     return StyleSheet.create({
//         // ...startScreen,
//         logo: {
//             ...centered,
//             marginBottom: '30%',
//             marginTop: '45%',
//         },
//         startScreen: {
//             alignItems: 'center',
//             flex: 1,
//             ...fullSize,
//         },

//         // ...gameOverScreen,
//         gameOverInfoContainer: {
//             ...flexCentered,
//             height: '80%',
//         },
//         gameOverTextContainer: {
//             ...flexCentered,
//             height: '45%',
//             width: '100%',
//         },
//         gameOverText: {
//             fontSize: font.L,
//             marginVertical: spacing.M,
//         },
//         bannerContainer: {
//             width: '100%',
//             height: '35%',
//             marginTop: '5%',
//         },
//         blueBanner: {
//             position: 'absolute',
//             width: '100%',
//             height: '80%',
//             bottom: 0,
//             shadowColor: color.black,
//             shadowOffset: {
//                 width: 0,
//                 height: 0,
//             },
//             shadowOpacity: 0.25,
//             shadowRadius: 15,
//             elevation: 5,
//             overflow: 'visible',
//         },
//         bannerTextContainer: {
//             ...centered,
//             width: '100%',
//             height: '100%',
//             marginTop: '5%',
//         },
//         bannerText: {
//             position: 'relative',
//             textAlign: 'center',
//             fontSize: font.XL,
//         },
//         starsContainer: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             justifyContent: 'center',
//             height: '25%',
//             width: '100%',
//         },
//         starSocketContainer: {},
//         star: {
//             zIndex: 4,
//             position: 'absolute',
//             shadowColor: color.black,
//             shadowOffset: {
//                 width: 10,
//                 height: 10,
//             },
//             shadowOpacity: 0.25,
//             shadowRadius: 5,
//             elevation: 5,
//             overflow: 'visible',
//         },
//         starSocket: {
//             position: 'relative',
//         },
//         leftStarSocket: {
//             zIndex: 2,
//             top: baseUnit,
//             left: baseUnit * 2,
//             transform: [{ rotate: '-10deg' }],
//         },
//         rightStarSocket: {
//             zIndex: 2,
//             top: baseUnit,
//             right: baseUnit * 2,
//             transform: [{ rotate: '10deg' }],
//         },

//         // navButtonSection
//         navButtonSectionContainer: {
//             height: '20%',
//             alignItems: 'flex-start',
//             flexDirection: 'row',
//             justifyContent: 'space-evenly',
//         },
//         navButtonSectionNavButton: {
//             borderRadius: 50,
//         },
//         navButtonSectionNavButtonPos: {
//             height: 90,
//             shadowOffset: {
//                 width: 3,
//                 height: 3,
//             },
//             shadowOpacity: 0.3,
//             shadowRadius: 5,
//             width: 90,
//         },

//         // ...userProfileScreen,
//         genderButtons: {
//             flexDirection: 'row',
//             justifyContent: 'space-evenly',
//             width: '100%',
//         },
//         genderHelp: {
//             ...fullSize,
//             resizeMode: 'contain',
//         },
//         genderInfoButton: {
//             backgroundColor: color.gold,
//             borderRadius: 13,
//             height: 26,
//             position: 'absolute',
//             right: -20,
//             top: 0,
//             width: 26,
//         },
//         languageField: {
//             width: '80%',
//         },
//         languageSelector: {
//             width: '100%',
//         },
//         optionsContainer: {
//             position: 'absolute',
//             bottom: 10,
//             height: '75%',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//         },
//         saveContainer: {
//             ...centered,
//             height: '27%',
//             width: '100%',
//         },
//         optionContainer: {
//             alignItems: 'center',
//         },
//         optionText: {
//             color: color.white,
//             fontSize: font.L,
//         },
//         centeredView: {
//             ...flexCentered,
//             marginTop: 22,
//         },
//         modalView: {
//             margin: baseUnit * 2,
//             backgroundColor: color.gorse,
//             borderRadius: baseUnit * 2,
//             padding: 15,
//             alignItems: 'center',
//             shadowColor: color.black,
//             shadowOffset: {
//                 width: 0,
//                 height: 2,
//             },
//             shadowOpacity: 0.25,
//             shadowRadius: 4,
//             elevation: 5,
//         },
//         button: {
//             borderRadius: baseUnit * 2,
//             padding: baseUnit,
//             elevation: 2,
//         },
//         buttonOpen: {
//             backgroundColor: color.shocking_pink,
//         },
//         buttonClose: {
//             backgroundColor: color.dodger_blue,
//         },
//         textStyle: {
//             color: color.white,
//             fontWeight: 'bold',
//             textAlign: 'center',
//             fontSize: baseUnit * 2,
//             paddingHorizontal: baseUnit,
//         },
//         modalText: {
//             marginBottom: baseUnit * 1.5,
//             fontSize: baseUnit * 3,
//         },

//         // screen
//         background: {
//             ...flexCentered,
//             width: '100%',
//         },
//         screen: {
//             paddingTop: Constants.statusBarHeight,
//             flex: 1,
//             width: '100%',
//         },
//         view: {
//             flex: 1,
//         },

//         // button Main
//         mainButton: {
//             ...centered,
//             backgroundColor: color.gold,
//             borderRadius: baseUnit,
//             marginVertical: baseUnit,
//             width: '80%',
//             shadowColor: color.black,
//             shadowOffset: {
//                 width: 2,
//                 height: 2,
//             },
//             shadowOpacity: 0.2,
//             shadowRadius: 8,
//         },
//         text: {
//             color: color.light_blue,
//             fontSize: baseUnit * 5,
//             paddingHorizontal: baseUnit * 4,
//             ...transparentTextShadow,
//         },

//         // base text element (in appText)
//         baseText: {
//             color: color.white,
//             textShadowColor: 'rgba(0, 0, 0, 0.25)',
//             textShadowOffset: {
//                 width: 2,
//                 height: 2,
//             },
//             textShadowRadius: 8,
//         },

//         // deckOption
//         container: {
//             borderRadius: 15,
//             height: 70,
//             justifyContent: 'center',
//             marginBottom: baseUnit,
//             width: '100%',
//         },
//         notSelectedContainer: {
//             backgroundColor: color.white,
//         },
//         selectedContainer: {
//             backgroundColor: color.gold,
//             position: 'absolute',
//             shadowColor: color.black,
//             shadowOffset: {
//                 width: 4,
//                 height: 4,
//             },
//             shadowOpacity: 0.2,
//             shadowRadius: 5,
//         },
//         deckOptionText: {
//             color: color.light_blue,
//             fontSize: font.L,
//             paddingHorizontal: baseUnit,
//             textAlign: 'center',
//             ...transparentTextShadow,
//         },

//         // levelOption
//         levelOptionContainer: {
//             borderRadius: baseUnit * 1.5,
//             height: baseUnit * 15,
//             marginRight: baseUnit,
//             marginBottom: baseUnit,
//             width: baseUnit * 10.5,
//         },
//         levelOptionNotSelectedContainer: {
//             backgroundColor: color.white,
//         },
//         levelOptionSelectedContainer: {
//             backgroundColor: color.gold,
//             position: 'absolute',
//             shadowColor: color.black,
//             shadowOffset: {
//                 width: 4,
//                 height: 4,
//             },
//             shadowOpacity: 0.2,
//             shadowRadius: baseUnit / 2,
//         },
//         levelOptionText: {
//             color: color.light_blue,
//             fontSize: baseUnit * 6,
//             textAlign: 'center',
//             ...transparentTextShadow,
//             width: '100%',
//         },
//         redText: {
//             color: color.red,
//         },

//         // optionsResetScreen
//         buttonText: {
//             ...centered,
//             ...transparentTextShadow,
//             color: color.light_blue,
//             fontSize: 30,
//         },
//         message: {
//             color: color.white,
//             fontSize: 50,
//             lineHeight: 60,
//             marginTop: 30,
//             marginBottom: 20,
//             paddingTop: 20,
//             textAlign: 'center',
//             width: '90%',
//         },
//         subMessage: {
//             color: color.gold,
//             fontSize: 19,
//             marginBottom: 70,
//             textAlign: 'center',
//             width: '90%',
//         },
//         optionsScreen: {
//             alignItems: 'center',
//             width: '100%',
//         },

//         // optionsScreen
//         optionsScreenMessage: {
//             color: color.white,
//             fontSize: 60,
//             lineHeight: 60,
//             marginTop: 80,
//             paddingTop: 20,
//             textAlign: 'center',
//         },
//         optionsScreenSubMessage: {
//             color: color.gold,
//             fontSize: 19,
//             marginBottom: 100,
//             textAlign: 'center',
//         },

//         // helpMenuItem
//         helpMenuItemContainer: {
//             alignItems: 'center',
//             flexDirection: 'row',
//             height: 150,
//             justifyContent: 'space-between',
//             width: '100%',
//         },
//         helpMenuItemText: {
//             color: color.white,
//             fontSize: 25,
//         },
//         helpDivider: {
//             borderStyle: 'solid',
//             borderColor: color.white,
//             borderWidth: 0.2,
//             alignSelf: 'center',
//             height: 1,
//             width: '50%',
//         },
//         textContainer: {
//             height: '100%',
//             justifyContent: 'center',
//             width: '70%',
//         },
//         card: {
//             height: '100%',
//             marginRight: 10,
//             shadowColor: color.black,
//             shadowOffset: {
//                 width: 2,
//                 height: 2,
//             },
//             shadowOpacity: 0.2,
//             shadowRadius: 3,
//             transform: [{ rotate: '10deg' }],
//             width: '25%',
//         },
//         cardImage: {
//             ...fullSize,
//             position: 'absolute',
//             resizeMode: 'contain',
//         },

//         // levelSelectionScreen
//         club: {
//             position: 'absolute',
//         },
//         selections: {
//             alignItems: 'center',
//             flexDirection: 'row',
//             justifyContent: 'space-evenly',
//         },
//         selectionItem: {
//             color: color.white,
//             fontSize: 40,
//         },
//         menuButtonContainer: {
//             ...centered,
//         },

//         // optionsButton
//         optionsButtonContainer: {
//             ...centered,
//             backgroundColor: color.white,
//             borderRadius: 50,
//             height: 60,
//             width: 160,
//         },
//         optionsButtonSelectedContainer: {
//             position: 'absolute',
//             backgroundColor: color.gold,
//             shadowColor: color.black,
//             shadowOffset: {
//                 width: 3,
//                 height: 3,
//             },
//             shadowOpacity: 0.2,
//             shadowRadius: 3,
//         },
//         optionsButtonText: {
//             color: color.light_blue,
//             fontSize: 30,
//             ...transparentTextShadow,
//         },

//         // screenHeader
//         screenHeaderContainer: {
//             alignItems: 'center',
//             width: '100%',
//             marginTop: -10,
//         },
//         buttonPos: {
//             position: 'absolute',
//         },
//         headerText: {
//             color: color.gold,
//             fontSize: 60,
//             lineHeight: 55,
//             paddingTop: 40,
//             textAlign: 'center',
//             width: '80%',
//         },
//         leftButton: {
//             top: 0,
//             left: 20,
//         },
//         rightButton: {
//             top: 0,
//             right: 20,
//         },

//         // vertScrollSelector
//         vertScrollSelectorContainer: {
//             backgroundColor: color.white,
//             borderRadius: 50,
//             height: 60,
//             justifyContent: 'center',
//             width: 100,
//         },
//         indicator: {
//             position: 'absolute',
//             alignSelf: 'center',
//         },
//         option: {
//             ...centered,
//             backgroundColor: 'transparent',
//             marginHorizontal: 5,
//             width: 190,
//         },
//         vertScrollSelectorOptionText: {
//             color: color.light_blue,
//             fontSize: font.L,
//             ...transparentTextShadow,
//         },

//         // helpScreen
//         helpScreenContainer: {
//             alignSelf: 'center',
//             bottom: 0,
//             height: '90%',
//             marginBottom: platformBottom,
//             position: 'absolute',
//             width: '90%',
//         },
//         helpScreenSubContainer: {
//             ...fullSize,
//         },
//         helpScreenScreen: {
//             width: '100%',
//         },

//         // deckSelectionContainer
//         deckSelectionContainerContainer: {
//             alignSelf: 'center',
//             bottom: 0,
//             height: '70%',
//             marginBottom: platformBottom,
//             position: 'absolute',
//             width: '80%',
//         },
//         deckSelectionContainerSubContainer: {
//             ...fullSize,
//         },

//         // gameCard
//         gameCardContainer: {
//             height: '25%',
//             paddingHorizontal: 1,
//             shadowColor: color.black,
//             shadowOffset: {
//                 width: 2,
//                 height: 2,
//             },
//             shadowOpacity: 0.2,
//             shadowRadius: 3,
//             width: '33%',
//         },
//         // need this for the non-animated build
//         gameCardCard: {
//             ...fullSize,
//             position: 'absolute',
//             resizeMode: 'contain',
//         },
//         // need these for the animated build
//         gameCardCardFront: {
//             position: 'absolute',
//             backfaceVisibility: 'hidden',
//         },

//         hiddenCard: {
//             opacity: 0,
//             backfaceVisibility: 'hidden',
//         },

//         // gameCardsContainer
//         gameCardsContainerContainer: {
//             alignSelf: 'center',
//             alignItems: 'center',
//             flexDirection: 'row',
//             flexWrap: 'wrap',
//             height: '70%',
//             justifyContent: 'space-between',
//             width: '75%',
//         },

//         // levelSelectionContainer
//         levelSelectionContainerContainer: {
//             alignSelf: 'center',
//             bottom: 0,
//             height: '70%',
//             // TODO: fix with Constants (width of screen - width of container / 2) (unless this works)
//             // these 2 feel fragile...
//             left: '5.5%',
//             width: '94%',
//             marginBottom: platformBottom,
//             position: 'absolute',
//             overflow: 'scroll',
//         },
//         levelSelectionContainerSubContainer: {
//             flexDirection: 'row',
//             flexWrap: 'wrap',
//             ...fullSize,
//             overflow: 'visible',
//         },

//         // navButton
//         navButtonOverContainer: {
//             height: 69,
//             shadowColor: color.black,
//             shadowOffset: {
//                 width: 2,
//                 height: 2,
//             },
//             shadowOpacity: 0.2,
//             shadowRadius: 3,
//             width: 69,
//         },
//         navButtonContainer: { borderRadius: 35 },
//         icon: {
//             ...fullSize,
//         },

//         // speechBubble
//         speaker: {
//             alignSelf: 'center',
//             bottom: -10,
//             height: 170,
//             marginBottom: Platform.OS === 'ios' ? -40 : 0, // adjust to Constant
//             position: 'absolute',
//             width: '100%',
//         },
//         speakerImage: {
//             ...fullSize,
//             resizeMode: 'contain',
//         },
//         speakerTextContainer: {
//             ...flexCentered,
//             alignSelf: 'center',
//             height: '56%',
//             position: 'absolute',
//             top: -3,
//             width: '96%',
//         },
//         speakerText: {
//             // TODO: make font size change dynamically for 2 or 3 lines of text
//             // fontSize: 22, // ~ Max for 3 lines of text
//             // lineHeight: 29, // ~ Max for 3 lines of text
//             fontSize: 30, // ~ Max for 1- 2 lines of text
//             lineHeight: 40, // ~ Max for 1 - 2 lines of text
//             textAlign: 'center',
//         },

//         // streakTracker
//         streakContainer: {
//             alignSelf: 'center',
//             backgroundColor: 'red',
//             borderRadius: 40,
//             marginBottom: 20,
//             marginTop: 30,
//             paddingHorizontal: 30,
//             paddingVertical: 5,
//         },
//         streakText: {
//             fontSize: 25,
//             textAlign: 'center',
//         },
//     });
// };
