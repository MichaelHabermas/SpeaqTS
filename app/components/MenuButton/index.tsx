import { Image, ImageStyle, Pressable, StyleProp, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import Text, { FontEnum } from '../Text';

interface IMenuButton {
    chosen: boolean;
    onPress: () => void;
    titleKey: string;
}

export const MenuButton = (props: IMenuButton): JSX.Element => {
    const { chosen, onPress, titleKey } = props;

    const { t } = useAppContext();

    return (
        <Pressable onPress={onPress}>
            <View style={s.menu_button_container}>
                {chosen && <Image style={s.club as StyleProp<ImageStyle>} source={assets.menuAssets.orangeClub} />}
                <Text style={s.selection_item} fontFam={FontEnum.bowlby}>
                    {t(titleKey)}
                </Text>
            </View>
        </Pressable>
    );
};
