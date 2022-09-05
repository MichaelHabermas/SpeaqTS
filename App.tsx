import Navigator from './app/navigation/Navigator';
import { NavigationContainer } from '@react-navigation/native';
import { AppContextProvider } from "./app/contexts/appContext/AppContextProvider";

const App = () => {
  return (
      <NavigationContainer>
        <AppContextProvider>
          <Navigator />
        </AppContextProvider>
      </NavigationContainer>
  );
};

export default App;
