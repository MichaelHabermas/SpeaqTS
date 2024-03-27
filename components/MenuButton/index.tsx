import { ReactElement } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { AppText, FontEnum } from '../AppText';
import { assets } from '@/assets';
import { TranslationKey, useTranslations } from '@/utils/translations/useTranslations';
import { deviceSize } from '@/utils/responsive';
import { centered } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, baseUnit } = defaultTheme;

interface IMenuButton {
    chosen: boolean;
    onPress: () => void;
    titleKey: TranslationKey;
}

export const MenuButton = (props: IMenuButton): ReactElement => {
    const { chosen, onPress, titleKey } = props;
    const { t } = useTranslations();

    const fontSize = baseUnit * (deviceSize.isTablet ? 4.5 : 2.5);

    return (
        <Pressable onPress={onPress}>
            <View style={s.menu_button_container}>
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
