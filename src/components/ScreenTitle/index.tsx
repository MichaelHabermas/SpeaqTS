import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { getTitleFontSize } from '@/src/styles/getTitleFontSize';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, FontEnum } from '../AppText';
import { maxNavBtnSize, usableScreenWidth } from '@/src/styles/styles';
import { defaultTheme } from '@/src/styles/themes';

const { color } = defaultTheme;
const doubleNavBtnWidth = maxNavBtnSize * 2;
const labelContainerWidth = usableScreenWidth - doubleNavBtnWidth - 15;

interface IScreenTitle {
  title: string;
  fontSizeAdj?: number | undefined;
}

export const ScreenTitle = (props: IScreenTitle): ReactElement => {
  const { title, fontSizeAdj = 0 } = props;
  const { userProfile } = useAppContext();

  const textFontSize: number = getTitleFontSize(userProfile.userLanguage) + fontSizeAdj;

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
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: maxNavBtnSize,
    width: labelContainerWidth,
  },
  header_text: {
    alignSelf: 'center',
    color: color.gold,
    width: labelContainerWidth,
  },
});
