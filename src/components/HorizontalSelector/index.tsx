import { menuOptionsLabelFontSize } from '@/src/utils/responsive';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, FontEnum } from '@/src/components/AppText';
import { TranslationKey, useTranslations } from '@/src/utils/translations/useTranslations';
import { HorizontalScrollSelector, IHorizontalSelectorProps } from '../HorizontalScrollSelector';
import { defaultTheme } from '@/src/styles/themes';

const { color } = defaultTheme;

interface IHorizontalSelector extends IHorizontalSelectorProps {
  labelKey: TranslationKey;
}

export const HorizontalSelector = ({ labelKey, scrollOptions, update, style, initialItem }: IHorizontalSelector): ReactElement => {
  const { t } = useTranslations();

  return (
    <View style={s.option_container}>
      <View>
        <AppText style={s.option_text} fontFam={FontEnum.bowlby} fontSize={menuOptionsLabelFontSize}>
          {t(labelKey)}
        </AppText>
      </View>
      <View style={s.language_field}>
        <HorizontalScrollSelector scrollOptions={scrollOptions} initialItem={initialItem} update={update} style={style} />
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  language_field: {
    width: '80%',
  },
  option_container: {
    alignItems: 'center',
  },
  option_text: {
    color: color.white,
  },
});
