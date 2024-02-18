import AppText from '@/components/Text';
import { useRouter } from 'expo-router';
import { ReactElement, useEffect } from 'react';
import s from './_styles';
import { assets } from '@/assets';
import { ButtonMain } from '@/components/ButtonMain';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useTranslations } from '@/utils/translations/useTranslations';

const SentenceHelpScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();
    const { gameSettings } = useAppContext();

    const screenTitle: string = `${t('level')} ${gameSettings.currentLevel}`;

    useEffect(() => {
        console.log('SentenceHelpScreen');
    }, []);

    return (
        <Screen darkScreen style={s.options_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): void => router.back()}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={screenTitle}
                titleOffset={80}
            />
            <AppText style={s.options_screen_message}>{'Dame ____, per favore. = Give me _____, please.'}</AppText>
            <ButtonMain onPress={(): void => router.push(ScreenName.Start)} textKey={'continue'} />
        </Screen>
    );
};

export default SentenceHelpScreen;
