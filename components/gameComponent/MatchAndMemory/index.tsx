import { useRouter } from 'expo-router';
import { ReactElement } from 'react';
import { StyleSheet , View } from 'react-native';
import { assets } from '@/assets';
import { CommencementModal } from '@/components/speechBubbles/CommencementModal';
import { GameCardsContainer } from '@/components/GameCardsContainer';
import { Screen } from '@/components/Screen';
import { SpeechBubble } from '@/components/speechBubbles/SpeechBubble';
import { StreakTracker } from '@/components/StreakTracker';
import { closers } from '@/data/incidentals/closers';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { border } from '@/styles/styles';
import { WINDOW_HEIGHT } from '@/utils/constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const MatchAndMemory = (): ReactElement => {
    const router = useRouter();
    const { speaker, streak, updateStars, setHelpClicks, handleCardTap, request, currCardToChoose, isClosersOpen, speechCount } =
        useGameContext();
    const insets = useSafeAreaInsets();

    const preText: string = request?.pre ?? '';
    const postText: string = request?.post ?? '';
    const currCardText: string | undefined = currCardToChoose?.cardText;
    const gamePlayBubbleText: string = `${preText}${currCardText}${postText}`;

    const handleNavButtonTap = (screen: ScreenName): void => {
        streak > 0 && router.push(screen);
    };

    const handleHelpBtn = (): void => {
        updateStars(setHelpClicks);
        handleNavButtonTap(ScreenName.Help);
    };

    const handleOptionsBtn = (): void => {
        handleNavButtonTap(ScreenName.Options);
    };

    const navButtonProps = {
        navLeft: handleOptionsBtn,
        navLeftIcon: assets.buttons.optionsIconLight,
        navRight: handleHelpBtn,
        navRightIcon: assets.buttons.helpIconLight,
    };

    return (
        <Screen navButtonProps={navButtonProps}>
            {isClosersOpen ? <CommencementModal incidentals={closers} isOpen={isClosersOpen} /> : <></>}
            <View style={[s.view, { height: WINDOW_HEIGHT - insets.bottom }]}>
                <StreakTracker />
                <GameCardsContainer handleCardTap={handleCardTap} />
                {currCardText ? (
                    <SpeechBubble speaker={speaker} speechCount={speechCount} speechBubbleText={gamePlayBubbleText}
                        isTappable />
                ) : (
                    <></>
                )}
            </View>
        </Screen>
    );
};

const s = StyleSheet.create({
    view: {
        // ...border(),
        alignItems: 'center',
        justifyContent: 'space-between',
    },
});
