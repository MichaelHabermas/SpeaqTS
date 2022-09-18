import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

import { ITheme, useTheme } from "./themes";
// import { startScreen, gameOverScreen, gamePlayScreen } from "../screenStyles";
import Constants from "expo-constants";

export type StyleSheetTypes = ViewStyle | TextStyle | ImageStyle;

// export interface IStyles extends Record<string, StyleSheetTypes>{}

// TODO: fix this
export const useStyles = () => {
  const theme: ITheme = useTheme();

  return StyleSheet.create({
    // ...gamePlayScreen,

    // ...startScreen,
    logo: {
      alignItems: "center",
      justifyContent: "center",
      marginBottom: "30%",
      marginTop: "45%",
    },
    startScreen: {
      alignItems: "center",
      flex: 1,
      height: "100%",
      width: "100%",
    },
    // ...gameOverScreen,
    gameOverTextContainer: {
      display: "flex",
      flex: 1,
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    },
    gameOverText: {
      fontSize: theme.font.L,
      marginVertical: theme.spacing.M,
    },
    // screen
    background: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
    },
    screen: {
      paddingTop: Constants.statusBarHeight,
      flex: 1,
      width: "100%",
    },
    view: {
      flex: 1,
    },
  });
};
