import { Image, Pressable, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { imageStyleProps } from '../../ts/types/imageStyleProps';
import { TranslationKey, useTranslations } from '../../utils/translations/useTranslations';
import Text, { FontEnum } from '../Text';

interface IMenuButton {
    chosen: boolean;
    onPress: () => void;
    titleKey: TranslationKey;
}

export const MenuButton = (props: IMenuButton): JSX.Element => {
    const { chosen, onPress, titleKey } = props;

    const { t } = useTranslations();

    return (
        <Pressable onPress={onPress}>
            <View style={s.menu_button_container}>
                {chosen && <Image style={s.club as imageStyleProps} source={assets.menuAssets.orangeClub} />}
                <Text style={s.selection_item} fontFam={FontEnum.bowlby}>
                    {t(titleKey)}
                </Text>
            </View>
        </Pressable>
    );
};
