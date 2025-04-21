# Speaq App Architecture Diagrams

This document contains diagrams illustrating the architecture, data flow, and user journey of the Speaq language learning application.

## 1. Application Architecture

```mermaid
graph TD
    subgraph Frontend
        App[App Entry Point]
        Router[Expo Router]
        Screens[App Screens]
        Components[UI Components]
        Hooks[Custom Hooks]

        subgraph Contexts
            AppContext[App Context - User data & game state]
            AudioContext[Audio Context - TTS system]
            NavigationContext[Navigation Context]
            GameContexts[Game-specific Contexts]
        end
    end

    subgraph Backend
        API[Backend API - Render]
        TTS[Amazon Polly TTS]
        Storage[Audio Caching]
    end

    App --> Router
    Router --> Screens
    Screens --> Components

    Components --> AppContext
    Components --> AudioContext
    Components --> NavigationContext
    Components --> GameContexts

    Screens --> Hooks
    Components --> Hooks

    AudioContext --> API
    API --> TTS
    API --> Storage

    style AppContext fill:#f9d,stroke:#333
    style AudioContext fill:#9df,stroke:#333
    style NavigationContext fill:#df9,stroke:#333
```

## 2. Data Structure

```mermaid
classDiagram
    class IAppData {
        +IUserProfile userProfile
        +IGameSettings gameSettings
        +Record<Game, IGameOption<Deck>[]> deckOptions
        +IGameOption<Game>[] gameOptions
        +GamesLevels gameLevelOptions
        +IGameCharacter[] gameChars
    }

    class IUserProfile {
        +Gender userGender
        +Language userLanguage
        +LanguageLearningOptionsType languageToLearn
        +IGameCharacter playerChar
    }

    class IGameSettings {
        +Game currentGame
        +number currentLevel
        +Deck currentDeckName
    }

    class IGameLevel {
        +number level
        +boolean locked
        +Stars stars
        +boolean completed
    }

    class IAudioContext {
        +handlePlayAudio(audioRequest)
        +clearAudioQueue()
        +pauseAudio()
        +resumeAudio()
        +isLoadingAudio
    }

    IAppData *-- IUserProfile
    IAppData *-- IGameSettings
    IAppData o-- IGameLevel
```

## 3. Audio System Architecture

```mermaid
graph TD
    subgraph AudioContext
        AudioReq[Audio Request]
        AudioQueue[Audio Queue]
        Playback[Playback System]
        Pool[Audio Object Pool]
    end

    subgraph CacheSystem
        LocalCache[Local Device Cache]
        CloudCache[Server-side Cache]
    end

    subgraph BackendAPI
        TTSRequest[TTS API Request]
        Polly[Amazon Polly]
    end

    Component[Game Component] --> AudioReq
    AudioReq --> AudioQueue
    AudioQueue --> CheckCache{Check Cache}

    CheckCache -->|Cache Hit| LocalCache
    CheckCache -->|Cache Miss| TTSRequest

    TTSRequest --> Polly
    Polly --> CloudCache
    CloudCache --> LocalCache

    LocalCache --> Playback
    Playback <--> Pool

    style AudioQueue fill:#f96,stroke:#333
    style LocalCache fill:#9df,stroke:#333
    style Polly fill:#fd9,stroke:#333
```

## 4. Navigation Flow

```mermaid
stateDiagram-v2
    [*] --> Start

    Start --> UserProfile: First-time user
    UserProfile --> LevelSelect: Profile created

    Start --> LevelSelect: Returning user

    LevelSelect --> DeckSelect
    DeckSelect --> LevelSelect

    DeckSelect --> GameStart

    GameStart --> GoFish: Go Fish selected
    GameStart --> MatchAndMemory: Match & Memory selected
    GameStart --> War: War selected
    GameStart --> CatchARide: Catch a Ride selected

    GoFish --> GameOver
    MatchAndMemory --> GameOver
    War --> GameOver
    CatchARide --> GameOver

    GameOver --> GameStart: Replay
    GameOver --> LevelSelect: Next level
    GameOver --> Start: Home

    state GoFish {
        [*] --> Instructions
        Instructions --> Game
        Game --> Results
        Results --> [*]
    }

    state MatchAndMemory {
        [*] --> Instructions
        Instructions --> Cards
        Cards --> Results
        Results --> [*]
    }
```

## 5. User Experience Flow

```mermaid
journey
    title Speaq User Journey
    section First-time Setup
        Download app: 5
        Create profile: 3
        Select language to learn: 5
    section Initial Learning
        Complete Match & Memory tutorial: 4
        Unlock first deck: 5
        Complete first level: 5
    section Game Progression
        Unlock Go Fish game: 4
        Practice with different decks: 5
        Earn stars for performance: 3
    section Advanced Learning
        Unlock advanced games: 4
        Master complex language constructs: 3
        Achieve conversational fluency: 5
```

## 6. Game Module Structure

```mermaid
graph LR
    subgraph GameModules
        MM[Match and Memory]
        GF[Go Fish]
        W[War]
        CAR[Catch a Ride]
    end

    subgraph ContentTypes
        Cards[Card Decks]
        Phrases[Phrases & Sentences]
        Questions[Questions & Responses]
        Directions[Directional Language]
        Smalltalk[Small Talk & Incidentals]
    end

    subgraph SkillDevelopment
        Visual[Visual-Verbal Association]
        Requests[Making Requests]
        Responses[Giving Responses]
        Compare[Comparison & Contrast]
        Direction[Following Directions]
        Conversation[Natural Conversation]
    end

    MM --> Cards
    MM --> Visual

    GF --> Cards
    GF --> Phrases
    GF --> Questions
    GF --> Requests
    GF --> Responses

    W --> Cards
    W --> Compare

    CAR --> Directions
    CAR --> Smalltalk
    CAR --> Direction
    CAR --> Conversation

    style MM fill:#f96,stroke:#333
    style GF fill:#9df,stroke:#333
    style W fill:#fd9,stroke:#333
    style CAR fill:#df9,stroke:#333
```

## 7. Audio Processing Sequence

```mermaid
sequenceDiagram
    participant C as Component
    participant AC as AudioContext
    participant LC as LocalCache
    participant API as Backend API
    participant P as Amazon Polly

    C->>AC: handlePlayAudio(request)
    AC->>AC: Add to audioQueue
    AC->>LC: Check local cache

    alt Cache hit
        LC-->>AC: Return cached audio
        AC->>AC: playAudio(audioString)
    else Cache miss
        AC->>API: fetchAudioJson(request)
        API->>P: Generate TTS audio
        P-->>API: Return audio data
        API->>API: Cache on server
        API-->>AC: Return audio data
        AC->>LC: Store in local cache
        AC->>AC: playAudio(audioString)
    end

    AC->>AC: Process next in queue
```

## 8. Data Flow Architecture

```mermaid
flowchart TD
    subgraph DataFlow
        AppState[App State]
        UserData[User Data]
        GameData[Game Data]
        AudioData[Audio Data]
    end

    subgraph Storage
        AsyncStorage[AsyncStorage]
        SQLite[SQLite Database]
        RemoteAPI[Remote API]
    end

    subgraph Components
        Screens[Screen Components]
        Game[Game Components]
        UI[UI Components]
    end

    AppState --> UserData
    AppState --> GameData
    AppState --> AudioData

    UserData <--> AsyncStorage
    GameData <--> SQLite
    AudioData <--> RemoteAPI

    UserData --> Screens
    GameData --> Game
    AudioData --> Game

    Screens --> UI
    Game --> UI

    style AppState fill:#f96,stroke:#333
    style AsyncStorage fill:#9df,stroke:#333
    style RemoteAPI fill:#fd9,stroke:#333
```

## 9. Adaptive Learning Process

```mermaid
graph TD
    Start[User Starts Level] --> Performance[User Performance Tracking]
    Performance --> Analysis[Performance Analysis]

    Analysis -->|Good Performance| Advance[Advance to Next Level]
    Analysis -->|Average Performance| Adjust[Adjust Difficulty]
    Analysis -->|Poor Performance| Repeat[Repeat Level with Hints]

    Advance --> UnlockContent[Unlock New Content]
    Adjust --> ModifyPrompts[Modify Prompts/Interactions]
    Repeat --> IncreaseHelp[Increase Assistive Features]

    UnlockContent --> NextChallenge[Present Next Challenge]
    ModifyPrompts --> ReplayLevel[Replay Current Level]
    IncreaseHelp --> ReplayLevel

    style Performance fill:#f96,stroke:#333
    style Analysis fill:#9df,stroke:#333
    style UnlockContent fill:#fd9,stroke:#333
```

## 10. Multi-Language Support Architecture

```mermaid
graph TB
    subgraph Languages
        EN[English]
        ES[Spanish]
        FR[French]
        IT[Italian]
        DE[German]
        RU[Russian]
    end

    subgraph ContentSystem
        Cards[Card Collections]
        Phrases[Phrase Libraries]
        Voices[Voice Selection]
        Cultural[Cultural Elements]
    end

    subgraph Localization
        UI[UI Text]
        Instructions[Game Instructions]
        Feedback[User Feedback]
    end

    Languages --> ContentSystem
    Languages --> Localization

    ContentSystem --> CardDecks[Language-Specific Decks]
    ContentSystem --> VoiceMapping[Gender & Culture Voice Mapping]
    ContentSystem --> Expressions[Cultural Expressions]

    Localization --> UIStrings[Localized UI Strings]
    Localization --> HelpSystem[Contextual Help]

    style EN fill:#f96,stroke:#333
    style ES fill:#9df,stroke:#333
    style FR fill:#fd9,stroke:#333
    style IT fill:#df9,stroke:#333
    style DE fill:#fdb,stroke:#333
    style RU fill:#dbf,stroke:#333
```
