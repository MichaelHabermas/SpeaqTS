import { NavigationRoute, NavigationScreenProp } from 'react-navigation';

interface RouteParams {
    name: string;
    id: number;
}

export interface IScreenNavigationProps {
    navigation: NavigationScreenProp<NavigationRoute<RouteParams>>;
}
