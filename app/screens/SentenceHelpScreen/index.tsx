

import s from './styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text from '../../components/Text';
import { ScreenName } from '../../ts/enums/ScreenName';
import { IScreenNavigationProps } from '../screenTypes';
import { useAppContext } from 'app/contexts/appContext/AppContextProvider';

export const SentenceHelpScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { t, gameSettings } = useAppContext();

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
            <ButtonMain
                onPress={(): boolean => navigation.navigate(ScreenName.Start)}
                textKey={'continue'}
            />
        </Screen>
    );
};
