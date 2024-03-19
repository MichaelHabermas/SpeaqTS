import { ReactElement, ReactNode } from 'react';
import { Text } from 'react-native';
import s from './styles';
import { StyleSheetTypes } from '@/styles/styles';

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
    const { children, style, fontFam = FontEnum.alfa, maxLines = 0 } = props;

    return (
        <Text className='text-red-500 text-3xl' numberOfLines={maxLines} style={[s.base_text, style, { fontFamily: fontFam }]}>
            {children}
        </Text>
    );
};

export default AppText;
