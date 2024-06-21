import { AppText } from 'components/AppText';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { defaultTheme } from '@/styles/themes';
import { getTabletResize } from '@/utils/responsive';
import { useTranslations } from '@/utils/translations/useTranslations';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';

const { font } = defaultTheme;

interface IGameOverDetailsProps {
  currDeckText: string;
  nextLevelText: string;
}

export const GameOverDetails = ({ currDeckText, nextLevelText }: IGameOverDetailsProps): ReactElement => {
  const { t } = useTranslations();
  const { getCurrentGameDeckTotalStars, getCurrentLevelStars, levelOptions } = useAppContext();

  const fontSize = getTabletResize(font.XL, font.L);
  const currentStars = `${t('current_stars')}: ${getCurrentGameDeckTotalStars(levelOptions) + getCurrentLevelStars()}`;

  return (
    <View style={s.c}>
      <AppText fontSize={fontSize}>{currDeckText}</AppText>
      <AppText fontSize={fontSize}>{nextLevelText}</AppText>
      <AppText fontSize={fontSize}>{currentStars}</AppText>
    </View>
  );
};

const s = StyleSheet.create({
  c: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
  },
});
