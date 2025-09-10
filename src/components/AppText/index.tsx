import { getLineHeight, getTabletResize, getTabletResizeUnit } from '@/src/utils/responsive';
import { PropsWithChildren, ReactElement, useState } from 'react';
import { LayoutChangeEvent, Platform, StyleSheet, Text, TextLayoutLine } from 'react-native';
import { StyleSheetTypes } from '@/src/styles/styles';
import { defaultTheme } from '@/src/styles/themes';

const { color } = defaultTheme;

export enum FontEnum {
  alfa = 'AlfaSlabOne_400Regular',
  bowlby = 'BowlbyOneSC_400Regular',
}

interface IAppText extends PropsWithChildren {
  fontFam?: FontEnum;
  style?: StyleSheetTypes;
  // "null" means use default font size
  fontSize: number | null;
  onLayout?: (event: LayoutChangeEvent) => void;
}

export const multilineTextTopPadding = getTabletResize(20, 5);

export const AppText = (props: IAppText): ReactElement => {
  const { children, style, onLayout, fontSize, fontFam = FontEnum.alfa } = props;

  const [numberOfLines, setNumberOfLines] = useState<number>(1);

  const textFontSize: number = fontSize ?? getTabletResizeUnit(3, 2);
  const isMultiLine: boolean = numberOfLines > 1;

  const getTextLineHeight = (): number | undefined => {
    if (!isMultiLine) {
      return undefined;
    }

    return getLineHeight(textFontSize);
  };

  const handleLinesChange = (lines: TextLayoutLine[]): void => {
    if (lines.length !== numberOfLines) {
      setNumberOfLines(lines.length);
    }
  };

  const textStyles = {
    fontFamily: Platform.select({
      android: fontFam === FontEnum.alfa ? FontEnum.alfa : FontEnum.bowlby,
      ios: fontFam === FontEnum.alfa ? 'AlfaSlabOne-Regular' : 'BowlbyOneSC-Regular', // PostScript names
    }),
    fontSize: textFontSize,
    lineHeight: getTextLineHeight(),
    paddingTop: (isMultiLine ? multilineTextTopPadding : 0) + (typeof style?.paddingTop === 'number' ? style.paddingTop : 0),
  };

  return (
    <Text style={[s.base_text, style, textStyles]} onLayout={onLayout} onTextLayout={(b): void => handleLinesChange(b.nativeEvent.lines)}>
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
