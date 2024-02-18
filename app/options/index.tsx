import { useRouter } from 'expo-router';
import { ReactElement, useEffect } from 'react';
import s from './_styles';
import { assets } from '@/assets';
import { OptionsButton } from '@/components/OptionsButton';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import AppText from '@/components/Text';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useTranslations } from '@/utils/translations/useTranslations';

const OptionsScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();

    useEffect(() => {
        console.log('OptionsScreen');
    }, []);

    return (
        <Screen darkScreen style={s.options_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): void => router.back()}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={t('options.options')}
                titleOffset={80}
            />
            <AppText style={s.options_screen_message}>{t('options.exit_to_home')}</AppText>
            <AppText style={s.options_screen_sub_message}>{t('options.all_progress_lost')}</AppText>
            <OptionsButton onPress={(): void => router.push(ScreenName.Start)} style={s.button_text} textKey={'options.exit'} />
        </Screen>
    );
};

export default OptionsScreen;
