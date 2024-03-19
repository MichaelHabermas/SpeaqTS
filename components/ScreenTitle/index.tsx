import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { getTitleFontSize } from '@/styles/getTitleFontSize';
import { WINDOW_WIDTH } from '@/utils/constants';
import { ReactElement } from 'react';
import { Platform, StyleSheet } from 'react-native';
import { AppText, FontEnum } from '../AppText';
import { maxNavBtnSize } from '@/components/NavButton/styles';
import { border, OS, usableScreenWidth } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { baseUnit, color } = defaultTheme;
const doubleNavBtnWidth = maxNavBtnSize * 2;
const labelContainerWidth = usableScreenWidth - doubleNavBtnWidth - (WINDOW_WIDTH > 400 ? 15 : 15);

const s = StyleSheet.create({
    header_text: {
        alignSelf: 'center',
        color: color.gold,
        minHeight: maxNavBtnSize,
        width: labelContainerWidth,
    },
});

interface IScreenTitle {
    title: string;
    fontSize?: number;
}

export const ScreenTitle = (props: IScreenTitle): ReactElement => {
    const { title, fontSize } = props;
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
        fontSize: fontSize ?? getTitleFontSize(userProfile.userLanguage),
        lineHeight: multiLine ? 45 : undefined,
        paddingTop: topPadding(),
        marginTop: isIOS && multiLine ? 0 : undefined,
    };

    return (
        <AppText style={textStyle} fontFam={FontEnum.bowlby}>
            {title}
        </AppText>
    );
};
