import { ReactElement } from 'react';
import { Text, View } from 'react-native';

export const AppLoading = (): ReactElement => {
  // TODO: this is *bad* UX. Make a proper <AppLoading /> component
  return (
    <View accessibilityLabel={'Loading'}>
      <Text style={{ fontSize: 100 }}>Loading...</Text>
    </View>
  );
};
