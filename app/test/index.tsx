import { useRouter } from 'expo-router';
import { ReactElement, useState } from 'react';
import { Button, Text, TouchableHighlight, View } from 'react-native';
import s from '@/app/test/_styles';
import { assets } from '@/assets';
import { Screen } from '@/components/Screen';
import AppText from '@/components/Text';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { IDbEntry, localDb } from '@/utils/appStorage/localSql';
import { audioCache } from '@/contexts/audioContext/audioCache';

export interface IButtonProps {
    onPress: () => void;
    text: string;
}

const TestBtn = (props: IButtonProps): ReactElement => {
    const { onPress, text } = props;

    return (
        <TouchableHighlight style={s.main_button} onPress={onPress}>
            <View style={s.button}>
                <Text adjustsFontSizeToFit={true} allowFontScaling={true} numberOfLines={1} style={s.text}>
                    {text}
                </Text>
            </View>
        </TouchableHighlight>
    );
};

const TestScreen = (): ReactElement => {
    const router = useRouter();
    const { unlockAllLevelOptions, userProfile } = useAppContext();
    const { handlePlayAudio, testAudioConnection } = useAudioContext();

    const testEntry: IDbEntry = { key: 'test_5', value: '909 09 09' };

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

    const addDbItem = async (): Promise<void> => {
        await localDb.addEntry(testEntry);
    };
    const deleteItem = (): void => {
        localDb.removeEntry(testEntry.key);
    };
    const getDbItem = async (): Promise<void> => {
        const item = await localDb.getAudioEntry(testEntry.key);
        console.log('Retrieved item: ', item);
    };
    const getDbEntries = async (): Promise<void> => {
        console.log(await localDb.getEntries());
    };

    const addCacheItem = (): void => {
        audioCache.put(testEntry);
    };
    const getCacheItem = async (): Promise<void> => {
        const item = await audioCache.get(testEntry.key);
        console.log('Retrieved item: ', item);
    };
    const getCacheEntries = (): void => {
        console.log(audioCache.display());
    };

    const navButtonProps = {
        navLeft: (): void => router.replace(ScreenName.Start),
        navLeftIcon: assets.buttons.optionsIconLight,
    };

    return <Text className='bg-red-700'>'Helloooo'</Text>;
    // return (
    //     // <Screen navButtonProps={navButtonProps}>
    //         {/*<View style={s.test_container}>*/}
    //         <Text className='bg-red-700'>'Helloooo'</Text>
    //         {/*<TestBtn text={'add to db'} onPress={addDbItem} />*/}
    //         {/*<TestBtn text={'get db item'} onPress={getDbItem} />*/}
    //         {/*<TestBtn text={'delete db item'} onPress={deleteItem} />*/}
    //         {/*<TestBtn text={'get local db entries'} onPress={getDbEntries} />*/}
    //
    //         {/*<TestBtn text={'add to cache'} onPress={addCacheItem} />*/}
    //         {/*<TestBtn text={'get cache item'} onPress={getCacheItem} />*/}
    //         {/*<TestBtn text={'get cache entries'} onPress={getCacheEntries} />*/}
    //
    //         {/*<TestBtn text={'audio test'} onPress={handleTestPlay} />*/}
    //         {/*<AppText>{audioErrorMessage}</AppText>*/}
    //         {/*<TestBtn text={'test connections'} onPress={handleTestConnection} />*/}
    //         {/*<AppText>{testConnectionResponse}</AppText>*/}
    //         {/*<TestBtn text={'unlock levels'} onPress={unlockAllLevelOptions} />*/}
    //         {/*</View>*/}
    //     // </Screen>
    // );
};

export default TestScreen;
