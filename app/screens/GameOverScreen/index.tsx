import { Image, View } from 'react-native';
import { Stars } from '../../ts/interfaces/IGameLevel';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

import s from './styles';
import { assets } from '../../assets';
import { GameOverNavButtons } from '../../components/GameOverNavButtons';
import { Screen } from '../../components/Screen';
import Text from '../../components/Text';
import { TriStarContainer } from '../../components/TriStarContainer';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { useTranslations } from '../../utils/translations/useTranslations';
import { IScreenNavigationProps } from '../screenTypes';

export const GameOverScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { t } = useTranslations();

    const { gameSettings, levelOptions } = useAppContext();

    const currLevel: number | null = gameSettings.currentLevel;

    if (!currLevel) {
        throw new Error('Current level number not set.');
    }

    const nextLevel: number = currLevel + 1;
    const currLevelText: string = `${t('level')} ${currLevel}`;
    const completeText: string = `${t('complete')}`;
    const currDeckText: string = `${t('deck')}: ${gameSettings.currentDeckName}`;
    const nextLevelText: string = `${t('next_level')}: ${nextLevel}`;
    const { stars } = levelOptions[currLevel - 1];
    const starsText: string = `${t('stars')}: ${stars}`;

    /**
     * TODO: this screen needs a LOT of work
     * 1. list needed work
     * 2. style it
     * 3. scoring;
     * 4. ...
     **/
    return (
        <Screen darkScreen>
            <View style={s.game_over_info_container}>
                <View style={s.banner_container}>
                    <Image source={assets.menuAssets.blueBanner} style={s.blue_banner as imageStyleProps} />
                    <View style={s.banner_text_container}>
                        <Text style={s.banner_text}>{currLevelText}</Text>
                        <Text style={s.banner_text}>{completeText}</Text>
                    </View>
                </View>
                <TriStarContainer stars={stars} />
                <View style={s.game_over_text_container}>
                    <Text style={s.game_over_text}>{currDeckText}</Text>
                    <Text style={s.game_over_text}>{starsText}</Text>
                    <Text style={s.game_over_text}>{nextLevelText}</Text>
                </View>
            </View>
            <GameOverNavButtons navigation={navigation} />
        </Screen>
    );
};
