import { ScreenTitle } from '@/components/ScreenTitle';
import { AppText } from 'components/AppText';
import { useRouter } from 'expo-router';
import { ReactElement } from 'react';
import s from './_styles';
import { assets } from '@/assets';
import { ButtonMain } from 'components/buttons/ButtonMain';
import { Screen } from '@/components/Screen';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useTranslations } from '@/utils/translations/useTranslations';

const SentenceHelpScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();
    const { gameSettings } = useAppContext();

    const screenTitle: string = `${t('level')} ${gameSettings.currentLevel}`;
    const navButtonProps = {
        navLeft: (): void => router.back(),
        navLeftIcon: assets.buttons.backIconDark,
    };

    return (
        <Screen darkScreen navButtonProps={navButtonProps}>
            <ScreenTitle title={screenTitle} />
            <AppText fontSize={null} style={s.options_screen_message}>
                {'Dame ____, per favore. = Give me _____,' + ' please.'}
            </AppText>
            <ButtonMain onPress={(): void => router.replace(ScreenName.Start)} textKey={'continue'} />
        </Screen>
    );
};

export default SentenceHelpScreen;
