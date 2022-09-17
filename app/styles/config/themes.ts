import { palette } from './palette';

// TODO: update this
const defaultTheme = {
	color: {
		gold: palette.gold,
		lightBlue: palette.light_blue,
		black: palette.black,
		white: palette.white,
	},
	spacing: {
		S: 15, // currently unused
		M: 20,
		L: 30, // currently unused
	},
	font: {
		primary: palette.lato, // might not be needed? fixed on load?
		secondary: palette.poppins, // might not be needed? fixed on load?
		size: {
			S: 15, // currently unused
			M: 20,
			L: 30, // currently unused
		},
	},
};

// this can be modified to include more themes in the future
export const useTheme = () => defaultTheme;
