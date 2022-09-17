import { StyleSheet } from "react-native";

import { useTheme } from "./themes";

import { components } from "../components";
import { global } from "../global";
import {
  startScreen,
  charSelectScreen,
  gamePlayScreen,
  gameOverScreen,
} from "../screenStyles";

// TODO: fix this
export const useStyles = () => {
  const theme = useTheme();
  return StyleSheet.create({
    // ...components,
    // ...global,
    // ...startScreen,
    // ...charSelectScreen,
    // ...gamePlayScreen,
    // ...gameOverScreen,

    // app: {
    //   alignItems: "center",
    //   backgroundColor: theme.color.appBackground,
    //   color: theme.color.font,
    //   flexDirection: "column",
    //   justifyContent: "center",
    // },
  });
};
