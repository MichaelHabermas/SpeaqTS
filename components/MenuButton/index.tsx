import { ReactElement } from 'react';
import { Image, Pressable, View } from 'react-native';
import { AppText, FontEnum } from '../AppText';

import s from './styles';
import { assets } from '@/assets';
import { TranslationKey, useTranslations } from '@/utils/translations/useTranslations';

interface IMenuButton {
    chosen: boolean;
    onPress: () => void;
    titleKey: TranslationKey;
}

export const MenuButton = (props: IMenuButton): ReactElement => {
    const { chosen, onPress, titleKey } = props;
    const { t } = useTranslations();

    return (
        <Pressable onPress={onPress}>
            <View style={s.menu_button_container}>
                {chosen && <Image style={s.club} source={assets.menuAssets.orangeClub} />}
                <AppText style={s.selection_item} fontFam={FontEnum.bowlby}>
                    {t(titleKey)}
                </AppText>
            </View>
        </Pressable>
    );
};
