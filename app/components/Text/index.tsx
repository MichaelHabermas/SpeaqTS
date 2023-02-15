
import { ReactNode } from 'react';
import * as React from 'react';
import { Text } from 'react-native';

import s from './styles';
import { StyleSheetTypes } from '../../styles/config/styles';

export enum FontEnum {
    alfa = 'AlfaSlabOne_400Regular',
    bowlby = 'BowlbyOneSC_400Regular',
}

interface IAppText {
    children: ReactNode;
    fontFam?: FontEnum;
    style?: StyleSheetTypes | StyleSheetTypes[];
}

const AppText = (props: IAppText): JSX.Element => {
    const { children, fontFam = FontEnum.alfa, style } = props;

    return (
        <Text numberOfLines={4} style={[s.base_text, style, { fontFamily: fontFam }]}>
            {children}
        </Text>
    );
};

export default AppText;
