import { NavigationRoute, NavigationScreenProp } from 'react-navigation';

export interface IScreenNavigationProps {
  navigation: NavigationScreenProp<NavigationRoute<any>>;
  route?: any;
}
