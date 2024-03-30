import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gender } from '@/ts/enums/Gender';
import { OptionsButton } from '../../buttons/OptionsButton';

interface IGenderButtons {
    isUserFemale: boolean;
    handleSelectGender: (gender: Gender) => void;
}

export const GenderButtons = (props: IGenderButtons): ReactElement => {
    const { isUserFemale, handleSelectGender } = props;

    return (
        <View style={s.c}>
            <OptionsButton isSelected={isUserFemale} onPress={(): void => handleSelectGender(Gender.Female)} textKey={'female'} />
            <OptionsButton isSelected={!isUserFemale} onPress={(): void => handleSelectGender(Gender.Male)} textKey={'male'} />
        </View>
    );
};

const s = StyleSheet.create({
    c: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: '100%',
    },
});
