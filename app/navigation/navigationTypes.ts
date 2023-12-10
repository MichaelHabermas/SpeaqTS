import { NavigationRoute, NavigationScreenProp } from 'react-navigation';

interface RouteParams {
    name: string;
    id: number;
}

export type Navigation = NavigationScreenProp<NavigationRoute<RouteParams>>;

export interface IScreenNavigationProps {
    navigation: Navigation;
}
