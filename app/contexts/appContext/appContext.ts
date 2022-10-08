import { Context, createContext } from 'react';

import { IAppContext } from './IAppContext';

const AppContext: Context<IAppContext> = createContext<IAppContext>({} as IAppContext);

export default AppContext;
