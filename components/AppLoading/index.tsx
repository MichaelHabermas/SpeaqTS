import { ReactElement } from 'react';
import { View } from 'react-native';

export const AppLoading = (): ReactElement => {
    // TODO: this is *bad* UX. Make a proper <AppLoading /> component
    return <View accessibilityLabel={'Loading'} />;
};
``;
