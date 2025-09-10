import { getResponsiveWidth } from '@/src/utils/responsive';
import { ReactElement } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { optionsGap, selectionContainer } from '@/src/styles/styles';
import { OptionsList } from '../OptionsList';
import { IGameOption } from '@/src/ts/interfaces/IGameOption';
import { Game } from '@/src/ts/enums/Game';
import { Deck } from '@/src/ts/enums/Deck';

interface IProps {
  options: Array<IGameOption<Game | Deck>>;
}

export const SelectionContainer = ({ options }: IProps): ReactElement => {
  return (
    <View style={s.c}>
      <FlatList
        style={s.c_list}
        keyExtractor={({ name }): string => name}
        data={options}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.contentContainerStyle}
        renderItem={({ item }): ReactElement => <OptionsList option={item} />}
      />
    </View>
  );
};

const s = StyleSheet.create({
  c: {
    ...selectionContainer,
    alignContent: 'center',
    alignSelf: 'center',
  },
  c_list: {
    maxWidth: getResponsiveWidth(95),
  },
  contentContainerStyle: {
    gap: optionsGap,
    width: '100%',
  },
});
