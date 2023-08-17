import { debounce } from 'lodash';

import s from './styles';
import { assets } from '../../assets';
import { OptionsButton } from '../../components/OptionsButton';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text, { FontEnum } from '../../components/Text';
import { VerticalSelector } from '../../components/VerticalSelector';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { getKeyByValue } from '../../ts/types/PickFromEnum';
import { CHOOSE_OPTION, scrollOptions1 } from '../../utils/constants';
import { LanguageNamesMap } from '../../utils/LanguageNamesMap';
import { IScreenNavigationProps } from '../screenTypes';

export const OptionsResetScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { resetProfile, userProfile, updateUserProfile } = useAppContext();

    const scrollOptions: string[] = scrollOptions1.map((lang: Language | string) => LanguageNamesMap[lang]);
    const initialItem = scrollOptions.find((scrollOption) => scrollOption === LanguageNamesMap[userProfile.userLanguage])

    const handleReset = (): void => {
        resetProfile();
        navigation.navigate(ScreenName.Start);
    };

    const handleUpdate = debounce((item: string): void => {
        const newUserLang: Language | typeof CHOOSE_OPTION | undefined = getKeyByValue(LanguageNamesMap, item);
        if (!newUserLang || newUserLang === CHOOSE_OPTION) {
            return;
        }
        updateUserProfile({
            ...userProfile,
            userLanguage: newUserLang,
        });
    }, 100);

    return (
        <Screen darkScreen style={s.options_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): boolean => navigation.navigate(ScreenName.Start)}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={'Options'}
                titleOffset={80}
            />

            <VerticalSelector label={'User Lang'} scrollOptions={scrollOptions} update={handleUpdate} initialItem={initialItem} />

            <Text style={s.message}>{'Reset Profile and Progress?'}</Text>
            <Text fontFam={FontEnum.alfa} style={s.sub_message}>
                {'WARNING: This will reset all progress and achievements, and cannot be undone.'}
            </Text>
            <OptionsButton onPress={handleReset} style={s.button_text} btnText={'RESET'} />
        </Screen>
    );
};
