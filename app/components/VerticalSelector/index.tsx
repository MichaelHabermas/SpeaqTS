import { View } from 'react-native';

import s from './styles';
import Text, { FontEnum } from '../../components/Text';
import { VertScrollSelector } from '../../components/VertScrollSelector';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { StyleSheetTypes } from '../../styles/styles';

interface IVerticalSelector<TItem extends string> {
    labelKey: string;
    scrollOptions: TItem[];
    update: (item: TItem) => void;
    initialItem?: TItem;
    style?: StyleSheetTypes;
}

export const VerticalSelector = <TItem extends string,>({ labelKey, scrollOptions, update, style, initialItem }: IVerticalSelector<TItem>): JSX.Element => {
    const { t } = useAppContext();

    return (
        <View style={s.option_container}>
            <View>
                <Text style={s.option_text} fontFam={FontEnum.bowlby}>{t(labelKey)}</Text>
            </View>
            <View style={s.language_field}>
                <VertScrollSelector
                    scrollOptions={scrollOptions}
                    update={update}
                    style={style}
                    initialItem={initialItem}
                />
            </View>
        </View>
    );
};
