import { ReactElement } from 'react';

import s from './styles';
import { assets } from '../../assets';
import { OptionsButton } from '../../components/OptionsButton';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text from '../../components/Text';
import { IScreenNavigationProps } from '../../navigation/navigationTypes';
import { ScreenName } from '../../ts/enums/ScreenName';
import { useTranslations } from '../../utils/translations/useTranslations';

export const OptionsScreen = ({ navigation }: IScreenNavigationProps): ReactElement => {
    const { t } = useTranslations();

    return (
        <Screen darkScreen style={s.options_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): boolean => navigation.goBack()}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={t('options.options')}
                titleOffset={80}
            />
            <Text style={s.options_screen_message}>{t('options.exit_to_home')}</Text>
            <Text style={s.options_screen_sub_message}>{t('options.all_progress_lost')}</Text>
            <OptionsButton onPress={(): boolean => navigation.navigate(ScreenName.Start)} style={s.button_text} textKey={'options.exit'} />
        </Screen>
    );
};
