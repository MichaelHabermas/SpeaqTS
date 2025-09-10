import { getTabletResizeUnit } from '@/src/utils/responsive';
import { ReactElement } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { AppText, FontEnum } from '../../AppText';
import { assets } from '@/src/assets';
import { TranslationKey, useTranslations } from '@/src/utils/translations/useTranslations';
import { centered } from '@/src/styles/styles';
import { defaultTheme } from '@/src/styles/themes';

const { color } = defaultTheme;

interface IMenuButton {
  chosen: boolean;
  onPress: () => void;
  titleKey: TranslationKey;
}

export const MenuButton = (props: IMenuButton): ReactElement => {
  const { chosen, onPress, titleKey } = props;
  const { t } = useTranslations();

  const fontSize = getTabletResizeUnit(4.5, 2.5);

  return (
    <Pressable accessibilityLabel={t(titleKey)} onPress={onPress}>
      <View style={s.menu_button_container} accessibilityLabel={t(titleKey)}>
        {chosen && <Image style={s.club} source={assets.menuAssets.orangeClub} />}
        <AppText style={s.selection_item} fontFam={FontEnum.bowlby} fontSize={fontSize}>
          {t(titleKey)}
        </AppText>
      </View>
    </Pressable>
  );
};

const s = StyleSheet.create({
  club: {
    position: 'absolute',
  },
  menu_button_container: {
    ...centered,
  },
  selection_item: {
    color: color.white,
  },
});
