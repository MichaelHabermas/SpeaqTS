import { ReactNode, useContext } from 'react';
import * as React from 'react';
import { Text } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import { StyleSheetTypes } from '../styles/config/styles';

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

    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <Text numberOfLines={4} style={[styles.baseText, style, { fontFamily: fontFam }]}>
            {children}
        </Text>
    );
};

export default AppText;
