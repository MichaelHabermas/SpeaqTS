import { View } from 'react-native';

import s from './styles';
import { OptionsButton } from '../OptionsButton';
import { Gender } from '../../ts/enums/Gender';

interface IGenderButtons {
    isUserFemale: boolean;
    handleSelectGender: (gender: Gender) => void;
}

export const GenderButtons = (props: IGenderButtons): JSX.Element => {
    const { isUserFemale, handleSelectGender } = props;

    return (
        <View style={s.gender_buttons}>
            <OptionsButton
                isSelected={isUserFemale}
                onPress={(): void => handleSelectGender(Gender.Female)}
                textKey={'female'}
            />
            <OptionsButton
                isSelected={!isUserFemale}
                onPress={(): void => handleSelectGender(Gender.Male)}
                textKey={'male'}
            />
        </View>
    );
};
