import { StyleSheetTypes } from '../config/styles';
import { ITheme, useTheme } from '../config/themes';

const theme: ITheme = useTheme();

export const gameOverScreen: Record<string, StyleSheetTypes> = {
    gameOverTextContainer: {
        display: 'flex',
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
    gameOverText: {
        fontSize: theme.font.L,
        marginVertical: theme.spacing.M,
    },
};
