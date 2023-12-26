import { ReactElement } from 'react';

import s from './styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text from '../../components/Text';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IScreenNavigationProps } from '../../navigation/navigationTypes';
import { ScreenName } from '../../ts/enums/ScreenName';
import { useTranslations } from '../../utils/translations/useTranslations';

export const SentenceHelpScreen = ({ navigation }: IScreenNavigationProps): ReactElement => {
    const { t } = useTranslations();

    const { gameSettings } = useAppContext();

    const screenTitle: string = `${t('level')} ${gameSettings.currentLevel}`;

    // TODO: fix Text block translation
    return (
        <Screen darkScreen style={s.options_screen}>
            <ScreenHeader
                showLeftButton={true}
                navLeft={(): boolean => navigation.goBack()}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={screenTitle}
                titleOffset={80}
            />
            <Text style={s.options_screen_message}>{'Dame ____, per favore. = Give me _____, please.'}</Text>
            <ButtonMain onPress={(): boolean => navigation.navigate(ScreenName.Start)} textKey={'continue'} />
        </Screen>
    );
};
