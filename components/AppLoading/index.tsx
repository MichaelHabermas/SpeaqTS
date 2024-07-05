import { ReactElement } from 'react';
import { Text, View, StyleSheet, ImageBackground } from 'react-native';
import { assets } from '@/assets';

export const AppLoading = (): ReactElement => {
  // TODO: this is *bad* UX. Make a proper <AppLoading /> component
  return (
    <View style={s.c} accessibilityLabel={'Loading'}>
      <ImageBackground source={assets.menuAssets.loadingBackground} style={s.background}>
        <Text style={{ fontSize: 80 }}>Loading...</Text>
      </ImageBackground>
    </View>
  );
};

const s = StyleSheet.create({
  c: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: 'white',
  },
  background: {
    flex: 1,
  },
});
