import { deviceSize, getLineHeight } from '@/utils/responsive';
import { ReactElement, ReactNode, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { StyleSheetTypes } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, baseUnit } = defaultTheme;

export enum FontEnum {
    alfa = 'AlfaSlabOne_400Regular',
    bowlby = 'BowlbyOneSC_400Regular',
}

interface IAppText {
    children: ReactNode;
    fontFam?: FontEnum;
    style?: StyleSheetTypes | StyleSheetTypes[];
    // "null" means use default font size
    fontSize: number | null;
}

export const AppText = (props: IAppText): ReactElement => {
    const { children, style, fontSize, fontFam = FontEnum.alfa } = props;

    const [numberOfLines, setNumberOfLines] = useState<number>(1);

    const textFontSize: number = fontSize ?? baseUnit * (deviceSize.isTablet ? 3 : 2);
    const isMultiLine: boolean = numberOfLines > 1;

    const getTextLineHeight = (): number | undefined => {
        if (!isMultiLine) {
            return undefined;
        }

        return getLineHeight(textFontSize);
    };

    const handleLinesChange = (lines: number): void => {
        if (lines !== numberOfLines) {
            setNumberOfLines(lines);
        }
    };

    const textStyles = {
        fontFamily: fontFam,
        fontSize: textFontSize,
        lineHeight: getTextLineHeight(),
    };

    return (
        <Text
            numberOfLines={numberOfLines}
            style={[s.base_text, style, textStyles]}
            onTextLayout={(b): void => handleLinesChange(b.nativeEvent.lines.length)}
        >
            {children}
        </Text>
    );
};

const s = StyleSheet.create({
    base_text: {
        color: color.white,
        textAlign: 'center',
        textAlignVertical: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.25)',
        textShadowOffset: {
            width: 2,
            height: 2,
        },
        textShadowRadius: 8,
    },
});
