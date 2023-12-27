import { noop } from 'lodash';
import { ReactElement, useState } from 'react';
import { Modal, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { characters } from '../../data/characters';
import { IIncidentals } from '../../data/incidentals/types';
import { StyleSheetTypes } from '../../styles/styles';
import { Gender } from '../../ts/enums/Gender';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { getRandomArrayElement } from '../../utils/gameLogic';
import { getIncidental } from '../../utils/getIncidental';
import { SpeechBubble } from '../SpeechBubble';

interface IIncidentalModalProps {
    incidentals: IIncidentals;
}

const speakerStyle: StyleSheetTypes = {
    // alignSelf: 'center',
    // justifyContent: 'space-around',
    // height: 170,
    width: '100%',
};

export const IncidentalModal = ({ incidentals }: IIncidentalModalProps): ReactElement => {
    const { gameSettings, userProfile } = useAppContext();
    const { languageToLearn, userGender } = userProfile;
    const gameLevel = gameSettings.currentLevel;

    const [isModalVisible, setIsModalVisible] = useState<boolean>(true);

    if (!languageToLearn || !gameLevel) {
        throw new Error('Missing languageToLearn || currentLevel');
    }

    const getBubbleText = (speakerGender: Gender): string =>
        getIncidental({
            incidentals,
            language: languageToLearn,
            speakerGender,
            userGender,
            gameLevel,
        });

    const firstChar: ICharacter = getRandomArrayElement(characters);
    const secondChar: ICharacter = getRandomArrayElement(characters.filter(({ id }) => firstChar.id !== id));
    // const firstBubbleText: string = getBubbleText(firstChar.gender);
    // const secondBubbleText: string = getBubbleText(secondChar.gender);
    const firstBubbleText: string = 'hi';
    const secondBubbleText: string = 'hello';

    return (
        <Modal
            animationType={'fade'}
            transparent={false}
            visible={isModalVisible}
            onRequestClose={(): void => setIsModalVisible(!isModalVisible)}
        >
            <View style={s.modal}>
                <SpeechBubble
                    speaker={firstChar}
                    speakerStyle={speakerStyle}
                    speechCount={0}
                    setSpeechCount={(): void => noop()}
                    speechBubbleText={firstBubbleText}
                />
                <SpeechBubble
                    speaker={secondChar}
                    speakerStyle={speakerStyle}
                    speechCount={0}
                    setSpeechCount={(): void => noop()}
                    speechBubbleText={secondBubbleText}
                />
            </View>
        </Modal>
    );
};
