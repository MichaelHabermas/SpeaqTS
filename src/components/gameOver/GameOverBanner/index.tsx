import { AppText } from '@/src/components/AppText';
import { ReactElement } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { assets } from '@/src/assets';
import { defaultTheme } from '@/src/styles/themes';
import { imageStyleProps } from '@/src/ts/types/imageStyleProps';
import { useTranslations } from '@/src/utils/translations/useTranslations';
import { getResponsiveWidth, getTabletResize } from '@/src/utils/responsive';

const { font } = defaultTheme;

interface IGameOverBannerProps {
  currLevelText: string;
}

export const GameOverBanner = ({ currLevelText }: IGameOverBannerProps): ReactElement => {
  const { t } = useTranslations();

  const fontSize = getTabletResize(font.XXL, font.XL);

  return (
    <View style={s.c}>
      <Image source={assets.menuAssets.blueBanner} style={s.banner} />
      <View style={s.text_container}>
        <AppText style={s.text} fontSize={fontSize}>
          {currLevelText}
        </AppText>
        <AppText style={s.text} fontSize={fontSize}>
          {`${t('complete')}!`}
        </AppText>
      </View>
    </View>
  );
};

const blueBannerStyle: imageStyleProps = {
  // ...baseShadow(),
  bottom: 0,
  height: '80%',
  position: 'absolute',
  width: '100%',
};

const s = StyleSheet.create({
  banner: blueBannerStyle,
  c: {
    flex: 1,
    width: getResponsiveWidth(100),
  },
  text: {
    position: 'relative',
    textAlign: 'center',
  },
  text_container: {
    bottom: 0,
    height: '80%',
    justifyContent: 'center',
    position: 'absolute',
    width: '100%',
  },
});
