import * as React from 'react';
window.React = React;
import { ScreenName } from '@/ts/enums/ScreenName';
import { Redirect } from 'expo-router';
import { ReactElement } from 'react';

const App = (): ReactElement => {
  return <Redirect href={ScreenName.Start} />;
};

export default App;
