import { ScreenName } from '@/src/ts/enums/ScreenName';

export interface INavigationContext {
  currentScreen: ScreenName;
  handleNavigate: (newScreen: ScreenName) => void;
  goBack: () => void;
  dismissTo: (screen: ScreenName) => void;
}
