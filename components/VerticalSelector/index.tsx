import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, FontEnum } from 'components/AppText';
import { StyleSheetTypes } from '@/styles/styles';
import { TranslationKey, useTranslations } from '@/utils/translations/useTranslations';
import { VertScrollSelector } from '../VertScrollSelector';
import { defaultTheme } from '@/styles/themes';

const { color, font } = defaultTheme;

interface IVerticalSelector<TItem extends string> {
    labelKey: TranslationKey;
    scrollOptions: TItem[];
    update: (item: TItem) => void;
    initialItem?: TItem;
    style?: StyleSheetTypes;
}

export const VerticalSelector = <TItem extends string>({
    labelKey,
    scrollOptions,
    update,
    style,
    initialItem,
}: IVerticalSelector<TItem>): ReactElement => {
    const { t } = useTranslations();

    return (
        <View style={s.option_container}>
            <View>
                <AppText style={s.option_text} fontFam={FontEnum.bowlby} fontSize={font.L}>
                    {t(labelKey)}
                </AppText>
            </View>
            <View style={s.language_field}>
                <VertScrollSelector scrollOptions={scrollOptions} initialItem={initialItem} update={update} style={style} />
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
