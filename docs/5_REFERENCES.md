# Speaq References

This document catalogs the key technologies, frameworks, research, design patterns, and resources used in the development of Speaq, our immersive language learning application.

## Core Technologies

### Frontend Framework

- [React Native](https://reactnative.dev/) - Cross-platform mobile development framework
- [Expo](https://expo.dev/) - React Native toolkit and platform
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript for enhanced development experience

### Backend Services

- [Render](https://render.com/) - Cloud hosting platform for the backend API (<https://speak-js-be.onrender.com>)
- [Custom Audio API](https://speak-js-be.onrender.com/api/audio) - Text-to-speech processing and caching endpoint

### State Management

- [React Context API](https://reactjs.org/docs/context.html) - For application state management
- [UseRef](https://reactjs.org/docs/hooks-reference.html#useref) - For persistent values across renders

### Audio & Speech

- [Amazon Polly](https://aws.amazon.com/polly/) - Text-to-speech service with multiple voices and languages
- [Expo AV](https://docs.expo.dev/versions/latest/sdk/av/) - Audio/video playback and recording
- [Custom Audio Caching System](https://speak-js-be.onrender.com/api/audio) - For optimized audio delivery and performance

### Storage & Persistence

- [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/) - Local database storage
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) - Local key-value storage
- [Custom Audio Cache](https://github.com/yourusername/SpeaqTS/blob/main/contexts/audioContext/audioCache.ts) - Audio file caching mechanism

### UI & Animation

- [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/) - Native touch and gesture system
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) - Animations library

### Navigation

- [Expo Router](https://docs.expo.dev/routing/introduction/) - File-based routing for React Native

### Internationalization

- [i18n-js](https://www.npmjs.com/package/i18n-js) - Internationalization library
- [Expo Localization](https://docs.expo.dev/versions/latest/sdk/localization/) - Device locale detection

### Environment Configuration

- [React Native Dotenv](https://www.npmjs.com/package/react-native-dotenv) - Environment variable management

## Development & Deployment

### Development Tools

- [ESLint](https://eslint.org/) - Static code analysis
- [Prettier](https://prettier.io/) - Code formatting
- [TypeScript](https://www.typescriptlang.org/) - Type checking

### CI/CD & Deployment

- [EAS Build](https://docs.expo.dev/build/introduction/) - Expo Application Services for building native apps
- [EAS Update](https://docs.expo.dev/eas-update/introduction/) - Over-the-air updates

## Language Learning Research

### Immersive Learning

- [Krashen, S. (1982). Principles and practice in second language acquisition](https://www.sdkrashen.com/content/books/principles_and_practice.pdf) - Natural Approach to language acquisition
- [Swain, M. (1985). Communicative competence: Some roles of comprehensible input and comprehensible output in its development](https://doi.org/10.1075/sibil.15.09swa) - Output Hypothesis in language learning
- [Ellis, R. (2003). Task-based language learning and teaching](https://global.oup.com/academic/product/task-based-language-learning-and-teaching-9780194421591) - Task-based approach to language acquisition

### Game-Based Learning

- [Reinhardt, J., & Sykes, J. M. (2014). Digital game and play activity in L2 teaching and learning](https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1467-971X.2012.01754.x) - Games in language learning
- [Gee, J. P. (2007). What video games have to teach us about learning and literacy](https://www.amazon.com/Video-Learning-Literacy-Second-Language/dp/1403984530) - Learning principles in game design

### Adaptive Learning

- [Shute, V. J., & Zapata-Rivera, D. (2012). Adaptive educational systems](https://link.springer.com/chapter/10.1007/978-1-4614-5716-0_7) - Personalized learning paths
- [VanLehn, K. (2011). The relative effectiveness of human tutoring, intelligent tutoring systems, and other tutoring systems](https://www.tandfonline.com/doi/abs/10.1080/00461520.2011.611369) - Adaptive systems effectiveness

## Design Patterns & UI/UX Resources

### Visual Design

- [Material Design Guidelines](https://material.io/design) - Design system influence
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) - iOS design principles

### UI Patterns

- [Choices-Style Navigation Pattern](https://www.smashingmagazine.com/2018/02/comprehensive-guide-conversational-ui/) - Conversational UI techniques
- [Card-Based UI Design](https://www.nngroup.com/articles/cards-component/) - Card pattern for game elements
- [Progress Indication Patterns](https://www.nngroup.com/articles/progress-indicators/) - Level progression visualization

### Game Design Patterns

- [Game Design Patterns](https://www.amazon.com/Game-Design-Patterns-Staffan-Björk/dp/1584503548) - Structural elements of games
- [Rules of Play](https://mitpress.mit.edu/books/rules-play) - Game design fundamentals

## Audio System Architecture

### Speaq Audio System

- [Audio Context Provider](https://github.com/yourusername/SpeaqTS/blob/main/contexts/audioContext/AudioContextProvider.tsx) - Core audio playback system
- [Audio Pooling Pattern](https://github.com/yourusername/SpeaqTS/blob/main/contexts/audioContext/AudioContextProvider.tsx#L38-L55) - Reusable audio object pool for performance
- [Retry Mechanism](https://github.com/yourusername/SpeaqTS/blob/main/contexts/audioContext/AudioContextProvider.tsx#L126-L157) - Resilient audio playback with retry logic
- [Audio Queue Management](https://github.com/yourusername/SpeaqTS/blob/main/contexts/audioContext/AudioContextProvider.tsx#L215-L246) - Sequential audio processing system

### Audio API

- [Backend Audio API](https://speak-js-be.onrender.com/api/audio) - Custom text-to-speech and audio caching service
- [Authentication System](https://github.com/yourusername/SpeaqTS/blob/main/contexts/audioContext/AudioContextProvider.tsx#L15-L16) - API authentication for secure access

## Assets & Content Resources

### Audio

- [Amazon Polly Voices](https://aws.amazon.com/polly/features/#Wide_Selection_of_Voices_and_Languages) - Text-to-speech voice library
- [Free Sound](https://freesound.org/) - Sound effects

### Visuals

- [Illustrations and Character Design](https://www.figma.com/) - Created using Figma
- [Card and Game Icons](https://thenounproject.com/) - Visual elements source
- [Color Palette Resource](https://coolors.co/) - Color scheme generator

## Development Methodologies

### Agile & Project Management

- [Agile Development Methodology](https://agilemanifesto.org/) - Iterative development approach
- [Kanban Board System](https://trello.com/) - Task tracking and visualization

### Testing Frameworks

- [Jest](https://jestjs.io/) - JavaScript testing
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/) - Component testing

## Market & Competitor Research

### Language Learning Apps

- [Duolingo](https://www.duolingo.com/) - Gamified language learning
- [Babbel](https://www.babbel.com/) - Conversation-focused learning
- [Rosetta Stone](https://www.rosettastone.com/) - Immersive learning approach

### Market Research

- [Global Language Learning Market Report](https://www.grandviewresearch.com/industry-analysis/language-learning-market) - Market size and trends
- [Mobile Learning Trends](https://www.researchandmarkets.com/reports/4801445/global-mobile-learning-market-2019-2023) - Mobile education landscape

## Additional Resources

### Language Learning Communities

- [r/languagelearning](https://www.reddit.com/r/languagelearning/) - Reddit language learning community
- [Polyglot conferences](https://polyglotconference.com/) - Global language enthusiast events

### APIs & Services

- [AWS Services](https://aws.amazon.com/) - Cloud infrastructure
- [Render](https://render.com/) - Backend hosting platform

## Contributing Resources

- [GitHub Flow](https://docs.github.com/en/get-started/quickstart/github-flow) - Contribution workflow
- [Conventional Commits](https://www.conventionalcommits.org/) - Commit message standard

---

This references document will be continuously updated as new resources, technologies, and research are incorporated into the Speaq development process.
