import { ReactElement, ReactNode } from 'react';
import { Text } from 'react-native';

import s from './styles';
import { StyleSheetTypes } from '../../styles/styles';

export enum FontEnum {
    alfa = 'AlfaSlabOne_400Regular',
    bowlby = 'BowlbyOneSC_400Regular',
}

interface IAppText {
    children: ReactNode;
    maxLines?: number;
    fontFam?: FontEnum;
    style?: StyleSheetTypes | StyleSheetTypes[];
}

const AppText = (props: IAppText): ReactElement => {
    const { children, fontFam = FontEnum.alfa, style, maxLines } = props;

    const numberOfLines = maxLines ?? 4;

    return (
        <Text
            adjustsFontSizeToFit={true}
            allowFontScaling={true}
            numberOfLines={numberOfLines}
            style={[s.base_text, style, { fontFamily: fontFam }]}
        >
            {children}
        </Text>
    );
};

export default AppText;
