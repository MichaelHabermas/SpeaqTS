import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { getTitleFontSize } from '@/styles/getTitleFontSize';
import { WINDOW_WIDTH } from '@/utils/constants';
import { ReactElement } from 'react';
import { Platform, StyleSheet } from 'react-native';
import AppText, { FontEnum } from '../Text';
import { maxNavBtnSize } from '@/components/NavButton/styles';
import { OS, usableScreenWidth } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { baseUnit, color } = defaultTheme;
const doubleNavBtnWidth = maxNavBtnSize * 2;
const labelContainerWidth = usableScreenWidth - doubleNavBtnWidth - (WINDOW_WIDTH > 400 ? 15 : 15);

const s = StyleSheet.create({
    header_text: {
        alignSelf: 'center',
        // color: color.gold,
        minHeight: maxNavBtnSize,
        width: labelContainerWidth,
    },
});

interface IScreenTitle {
    title: string;
}

export const ScreenTitle = (props: IScreenTitle): ReactElement => {
    const { title } = props;
    const { userProfile } = useAppContext();

    const titleWords = title.split(' ');
    const multiLine = titleWords.length > 1;
    const isIOS = Platform.OS === OS.iOS;

    const topPadding = (): number | undefined => {
        if (multiLine) {
            return !isIOS ? 5 : 15;
        }
        return undefined;
    };

    const textStyle = {
        ...s.header_text,
        // fontSize: getTitleFontSize(userProfile.userLanguage),
        lineHeight: multiLine ? baseUnit * 2 : undefined,
        paddingTop: topPadding(),
        marginTop: isIOS ? -15 : undefined,
    };

    return (
        <AppText style={textStyle} fontFam={FontEnum.bowlby}>
            {title}
        </AppText>
    );
};
