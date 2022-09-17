import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

import { ITheme, useTheme } from "./themes";
import { startScreen, gameOverScreen, gamePlayScreen } from "../screenStyles";

export type StyleSheetTypes = ViewStyle | TextStyle | ImageStyle;

// export interface IStyles extends Record<string, StyleSheetTypes>{}

// TODO: fix this
export const useStyles = () => {
  const theme: ITheme = useTheme();

  return StyleSheet.create({
    ...startScreen,
    ...gameOverScreen,
    // ...gamePlayScreen,
  });
};
