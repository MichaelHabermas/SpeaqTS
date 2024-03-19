import { ScreenTitle } from '@/components/ScreenTitle';
import { useRouter } from 'expo-router';
import { ReactElement } from 'react';
import s from './_styles';
import { assets } from '@/assets';
import { OptionsButton } from '@/components/OptionsButton';
import { Screen } from '@/components/Screen';
import { AppText } from 'components/AppText';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useTranslations } from '@/utils/translations/useTranslations';
import { View } from 'react-native';

const OptionsScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();

    const navButtonProps = {
        navLeft: (): void => router.back(),
        navLeftIcon: assets.buttons.backIconDark,
    };

    return (
        <Screen darkScreen navButtonProps={navButtonProps}>
            <View>
                <ScreenTitle title={t('options.options')} />
                <View>
                    <AppText style={s.options_screen_message}>{t('options.exit_to_home')}</AppText>
                    <AppText style={s.options_screen_sub_message}>{t('options.all_progress_lost')}</AppText>
                </View>
                <OptionsButton onPress={(): void => router.replace(ScreenName.Start)} style={s.button_text} textKey={'options.exit'} />
            </View>
        </Screen>
    );
};

export default OptionsScreen;
