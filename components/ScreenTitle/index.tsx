import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { getTitleFontSize } from '@/styles/getTitleFontSize';
import { ReactElement } from 'react';
import { StyleSheet } from 'react-native';
import { AppText, FontEnum } from '../AppText';
import { border, maxNavBtnSize, usableScreenWidth } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color } = defaultTheme;
const doubleNavBtnWidth = maxNavBtnSize * 2;
const labelContainerWidth = usableScreenWidth - doubleNavBtnWidth - 15;

interface IScreenTitle {
    title: string;
    fontSize?: number;
}

export const ScreenTitle = (props: IScreenTitle): ReactElement => {
    const { title, fontSize } = props;
    const { userProfile } = useAppContext();

    // const isIOS: boolean = Platform.OS === OS.iOS;
    const textFontSize: number = fontSize ?? getTitleFontSize(userProfile.userLanguage);

    const textStyle = {
        ...s.header_text,
        // lineHeight: multiLine ? 45 : undefined,
        // paddingTop: topPadding(),
        // marginTop: isIOS && multiLine ? 0 : undefined,
    };

    return (
        <AppText style={textStyle} fontFam={FontEnum.bowlby} fontSize={textFontSize}>
            {title}
        </AppText>
    );
};

const s = StyleSheet.create({
    header_text: {
        ...border(),
        alignSelf: 'center',
        color: color.gold,
        minHeight: maxNavBtnSize,
        width: labelContainerWidth,
    },
});
