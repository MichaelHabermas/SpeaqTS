import * as React from 'react';
window.React = React;
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { Redirect } from 'expo-router';
import { ReactElement } from 'react';
import { Logger } from '@/src/utils/logger';

const App = (): ReactElement => {
  Logger.info('Speaq to Me.');

  return <Redirect href={ScreenName.Start} />;
};

export default App;
