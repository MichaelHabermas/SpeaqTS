import { useRouter } from 'expo-router';
import { ReactElement, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import s from '@/app/test/_styles';
import { assets } from '@/assets';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import AppText from '@/components/Text';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { localDb } from '@/utils/appStorage/localSql';

export interface IButtonProps {
    onPress: () => void;
    text: string;
}

const TestBtn = (props: IButtonProps): ReactElement => {
    const { onPress, text } = props;

    return (
        <Pressable style={s.main_button} onPress={onPress}>
            <View style={s.button}>
                <Text
                    adjustsFontSizeToFit={true}
                    allowFontScaling={true}
                    numberOfLines={1}
                    style={s.text}
                >
                    {text}
                </Text>
            </View>
        </Pressable>
    );
};

const TestScreen = (): ReactElement => {
    const router = useRouter();
    const { unlockAllLevelOptions, userProfile } = useAppContext();
    const { handlePlayAudio, testAudioConnection } = useAudioContext();

    const [testConnectionResponse, setTestConnectionResponse] = useState<string>('');
    const [audioErrorMessage, setAudioErrorMessage] = useState<string>('');

    const handleTestConnection = async (): Promise<void> => {
        const audioTestResponse = await testAudioConnection();
        setTestConnectionResponse(audioTestResponse ?? '');
    };

    const handleTestPlay = (): void => {
        if (!userProfile.languageToLearn) {
            setAudioErrorMessage('Language To Learn not set.');
            return;
        } else if (audioErrorMessage) {
            setAudioErrorMessage('');
        }

        handlePlayAudio({ sentence: "Everything is Awesome. Everything is cool when you're part of a team", voice: PollyVoice.Kendra });
    };

    const addItem = (): void => {
        localDb.addEntry({ key: 'test1', value: 'asdf' });
    };

    const deleteItem = (): void => {
        localDb.removeEntry('test1');
    };

    const getItem = async (): Promise<void> => {
        const item = await localDb.getAudioEntry('test1');
        console.log('Retrieved item: ', item);
    };

    const getKeys = async (): Promise<void> => {
        console.log(await localDb.getEntries());
    };

    return (
        <Screen style={s.test_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): void => router.push(ScreenName.Start)}
                navLeftIcon={assets.buttons.optionsIconLight}
            />
            <View style={s.test_container}>
                <TestBtn text={'audio test'} onPress={handleTestPlay} />
                <TestBtn text={'add'} onPress={addItem} />
                <TestBtn text={'get'} onPress={getItem} />
                <TestBtn text={'delete'} onPress={deleteItem} />
                <TestBtn text={'get keys'} onPress={getKeys} />
                <AppText>{audioErrorMessage}</AppText>
                <TestBtn text={'test connections'} onPress={handleTestConnection} />
                <AppText>{testConnectionResponse}</AppText>
                <TestBtn text={'unlock levels'} onPress={unlockAllLevelOptions} />
            </View>
        </Screen>
    );
};

export default TestScreen;
