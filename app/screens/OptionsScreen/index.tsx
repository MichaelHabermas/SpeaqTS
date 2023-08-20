import s from './styles';
import { assets } from '../../assets';
import { OptionsButton } from '../../components/OptionsButton';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text, { FontEnum } from '../../components/Text';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ScreenName } from '../../ts/enums/ScreenName';
import { IScreenNavigationProps } from '../screenTypes';

export const OptionsScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { t } = useAppContext();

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
            <Text fontFam={FontEnum.alfa} style={s.options_screen_sub_message}>
                {t('options.all_progress_lost')}
            </Text>
            <OptionsButton
                onPress={(): boolean => navigation.navigate(ScreenName.Start)}
                style={s.button_text}
                textKey={'options.exit'}
            />
        </Screen>
    );
};
