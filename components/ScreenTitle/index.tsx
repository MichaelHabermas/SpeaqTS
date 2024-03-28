import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { getTitleFontSize } from '@/styles/getTitleFontSize';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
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

    const textFontSize: number = fontSize ?? getTitleFontSize(userProfile.userLanguage);

    return (
        <View style={s.c}>
            <AppText style={s.header_text} fontFam={FontEnum.bowlby} fontSize={textFontSize}>
                {title}
            </AppText>
        </View>
    );
};

const s = StyleSheet.create({
    c: {
        ...border(),
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        minHeight: maxNavBtnSize,
        width: labelContainerWidth,
    },
    header_text: {
        ...border(),
        alignSelf: 'center',
        color: color.gold,
        width: labelContainerWidth,
    },
});
