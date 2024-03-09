import { useRouter } from 'expo-router';
import { ReactElement, useEffect, useState } from 'react';
import { Text, TouchableHighlight, View } from 'react-native';
import s from '@/app/test/_styles';
import { assets } from '@/assets';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import AppText from '@/components/Text';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { IDbEntry, localDb } from '@/utils/appStorage/localSql';
import { DLRUCache } from '@/utils/appStorage/LruCache';

export interface IButtonProps {
    onPress: () => void;
    text: string;
}

const TestBtn = (props: IButtonProps): ReactElement => {
    const { onPress, text } = props;

    return (
        <TouchableHighlight style={s.main_button} onPress={onPress}>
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
        </TouchableHighlight>
    );
};

const TestScreen = (): ReactElement => {
    const router = useRouter();
    const { unlockAllLevelOptions, userProfile } = useAppContext();
    const { handlePlayAudio, testAudioConnection } = useAudioContext();

    // const audioCache = new DLRUCache();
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

    // const addCacheItem = (): void => {
    //     audioCache.put(testEntry);
    // };

    const deleteItem = (): void => {
        localDb.removeEntry(testEntry.key);
    };

    // const getCacheItem = (): void => {
    //     const item = audioCache.get(testEntry.key);
    //     console.log('Retrieved item: ', item);
    // };

    const getDbItem = async (): Promise<void> => {
        const item = await localDb.getAudioEntry(testEntry.key);
        console.log('Retrieved item: ', item);
    };

    // const getCacheEntries = (): void => {
    //     console.log(audioCache.display());
    // };

    const getDbEntries = async (): Promise<void> => {
        console.log(await localDb.getEntries());
    };
    
    const init = (): void => {
        localDb.createAudioTable()
            .then((res) => {
                console.log('localDb entries: ', res);
                return localDb.getEntries();
            })
            .then((entries) => {
                console.log('handle entries: ', entries);
                // entries.forEach((entry) => {
                //     this.put(entry);
                // });
            });
    };
    
    useEffect(() => {
        init();
    }, []);

    return (
        <Screen style={s.test_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): void => router.replace(ScreenName.Start)}
                navLeftIcon={assets.buttons.optionsIconLight}
            />
            <View style={s.test_container}>
                <TestBtn text={'add to db'} onPress={addDbItem} />
                <TestBtn text={'get db item'} onPress={getDbItem} />
                <TestBtn text={'delete db item'} onPress={deleteItem} />
                <TestBtn text={'get local db entries'} onPress={getDbEntries} />

                {/* <TestBtn text={'add to cache'} onPress={addCacheItem} />
                <TestBtn text={'get cache item'} onPress={getCacheItem} />
                <TestBtn text={'get cache entries'} onPress={getCacheEntries} /> */}
                
                <TestBtn text={'audio test'} onPress={handleTestPlay} />
                <AppText>{audioErrorMessage}</AppText>
                <TestBtn text={'test connections'} onPress={handleTestConnection} />
                <AppText>{testConnectionResponse}</AppText>
                <TestBtn text={'unlock levels'} onPress={unlockAllLevelOptions} />
            </View>
        </Screen>
    );
};

export default TestScreen;
