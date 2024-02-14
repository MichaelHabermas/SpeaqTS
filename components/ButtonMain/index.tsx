import AppText from '@/components/Text';
import { ReactElement } from 'react';
import { Pressable, View } from 'react-native';
import s from './styles';
import { StyleSheetTypes } from '@/styles/styles';
import { TranslationKey, useTranslations } from '@/utils/translations/useTranslations';

export interface IButtonProps {
    onPress: () => void;
    textKey: TranslationKey;
    style?: StyleSheetTypes;
}

export const ButtonMain = (props: IButtonProps): ReactElement => {
    const { onPress, style, textKey = 'press' } = props;

    const { t } = useTranslations();

    return (
        <Pressable style={[s.main_button, style]} onPress={onPress} testID={'ButtonMain'}>
            <View style={s.button}>
                <AppText style={s.text}>{t(textKey)}</AppText>
            </View>
        </Pressable>
    );
};
