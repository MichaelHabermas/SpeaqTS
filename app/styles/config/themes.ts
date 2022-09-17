import { palette } from './palette';

type Color = Record<string, string>

interface ISize {
	S: number,
	M: number,
	L: number,
}

export interface ITheme {
	color: Color,
	spacing: ISize,
	font: ISize,
}

// TODO: update this
const defaultTheme: ITheme = {
	color: {
		gold: palette.gold,
		lightBlue: palette.light_blue,
		black: palette.black,
		white: palette.white,
	},
	spacing: {
		S: 15, // currently unused, need?
		M: 20,
		L: 30, // currently unused, need?
	},
	font: {
		S: 15, // currently unused, need?
		M: 20,
		L: 30, // currently unused, need?
	},
};

// this can be modified to include more themes in the future
export const useTheme = (): ITheme => defaultTheme;
