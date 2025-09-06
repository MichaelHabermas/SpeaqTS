# Speaq Product Requirements Document

## 1. Overview

Speaq is a mobile language learning application built with React Native and Expo, designed to help users learn foreign languages through interactive gameplay and immersive experiences. Unlike traditional language learning apps that focus on rote memorization and explicit grammar rules, Speaq takes a different approach by focusing on natural language acquisition through context-driven interactions, where language is the tool to accomplish meaningful goals.

## 2. Vision

Speaq aims to revolutionize language learning by creating a platform where users learn language as a means to an end rather than as the primary objective. By placing the user in scenarios where the language becomes a tool for achieving specific goals, we create a more natural and effective learning environment that mimics real-world language acquisition. Focuses on natural, native, and cultural expressions of the language, rather than what classic teachers think you should learn.

### 2.1 Speaq's North Star

- "Love Us, Leave Us, and Love Us"
  - We want our users to Love the app, interactions, and gameplay, become conversationally fluent as fast as possible so they can Leave us, and Love Us even after they no longer need us.
- Any program that is not focusing religiously on making the learner conversationally fluent as fast, as easily, and as fun as possible, will always be ripe for disruption.
- We will not be the first to market, but we will be the best.

## 3. Target Audience

- Primary: Language learners ages 10+ looking for an alternative to traditional language learning methods
- Secondary: Educational institutions seeking innovative language learning tools
- Tertiary: Business professionals needing to learn languages for work

## 4. Supported Languages

Initial language support includes:

- English
- Spanish
- French
- Italian
- German
- Russian

## 5. Core Principles

### 5.1 Shared Context

All interactions take place within a shared context that gives meaning to the language being learned.

### 5.2 Goal-Orientation

Language learning is positioned as a tool to accomplish specific tasks, rather than being the explicit focus.

### 5.3 Comprehensible Inputs and Outputs

All language components are designed to be understandable within the context they're presented.

### 5.4 Internalization of Expected Responses

Users learn to respond in the target language directly, avoiding translation from their native language.

### 5.5 Transactional Nature of Language

Language is presented as a tool for social interaction and achieving practical outcomes.

### 5.6 Natural, Native, and Cultural Expressions of the Language

Focuses on natural, native, and cultural expressions of the language, rather than what classic teachers think you should learn.

### 5.7 Incidental Language Learning

The app strategically incorporates casual, non-essential language elements that enhance the naturalness of conversations:

- Game introductions: "Hello, how are you?", "Are you ready to play?"
- Game conclusions: "Goodbye, see you next time!", "Thanks for playing!"
- Encouragement: "Great job!"
- Natural thought expressions: "Let me think...", "Give me a second..."

## 6. Game Modules

### 6.1 Match and Memory

**Purpose**: Establish fundamental connections between visual concepts and language
**Progression**: Users match images with corresponding words, phrases, questions,and sentences, building associative vocabulary
**Mechanics**: Traditional memory game with language components

### 6.2 Go Fish

**Purpose**: Develop request-making and response skills in practical contexts
**Progression**: Players learn to make requests, understand responses, and navigate information gaps
**Mechanics**: Card game where users must ask for specific cards using target language patterns

### 6.3 War

**Purpose**: Learn comparison and contrast expressions
**Progression**: Users compare values and articulate relationships between items
**Mechanics**: Card battle game requiring value comparison expressions

### 6.4 Catch a Ride

**Purpose**: Practice directional language and conversational skills
**Progression**: Users navigate using directions while maintaining casual conversation
**Mechanics**: Endless-runner style game with direction-following and conversation
**Examples**:

- Directions: "Take the second left", "Keep going straight", "Stop at the church"
- Small talk: "How's the weather in your city?", "I'm going to the gym later, are you coming?", "How's your mom been doing?"

## 7. Technical Specifications

### 7.1 Technology Stack

- Framework: React Native with Expo
- Language: TypeScript
- State Management: Context API
- Caching: Expo database cache for fast, frequently used audio files
- Audio: Integration with voice services (Amazon Polly)
- Asset Management: Local storage with cloud syncing
- Backend: Custom API hosted on Render (<https://speak-js-be.onrender.com>)
- Environment Variables: React Native Dotenv for configuration management

### 7.2 Audio System Architecture

- **Audio Context Provider**: Central management of all audio requests and playback
- **Audio Pooling**: Efficient reuse of audio objects to optimize memory usage and performance
- **Audio Queue**: Sequential processing of audio requests to prevent overlapping speech
- **Retry Logic**: Resilient playback with automatic retry on failure
- **Caching System**: Local and remote caching of audio files to minimize network requests and improve speed
- **Backend Integration**: Custom API for text-to-speech processing and audio file management

### 7.3 Platforms

- iOS (iPhone and iPad)
- Android (phones and tablets)

## 8. User Experience

### 8.1 Navigation

- "Choices" style interface for inter-gameplay navigation
- Clear, intuitive pathways between different game modes
- Consistent UI patterns across all game types

### 8.2 Visual Design

- Clean, modern interface with vibrant colors
- Character-driven interactions with diverse, culturally appropriate avatars
- Consistent visual language across the application
- Character-driven interactions

### 8.3 Progression System

- Level-based progression within each game
- Increasing complexity of language constructs as users advance
- Unlock system for advanced features and additional content
- Achievement tracking and performance metrics

## 9. Key Features

### 9.1 Avoidance of Explicit Teaching

- No grammar lessons
- Minimal translation

### 9.2 Progressive Learning

- Users earn the ability to type or speak responses as they advance
- Increasing complexity in sentence structure and vocabulary
- Adaptive difficulty based on user performance

### 9.3 Multiple Character System

- Diverse cast of characters with culturally appropriate names and voices
- Gender-appropriate language for different characters
- Voice acting in native accents

### 9.4 Gameplay Systems

#### 9.4.1 Card System

- Extensive decks of cards covering various themes (food, emotions, clothes, numbers, etc.)
- Cards contain visual language elements
- Cards serve as the foundation for multiple game mechanics

#### 9.4.2 Swipe Mechanics

- Swipe left to reject, right to accept
- Swipe to confirm direction (ex. "Catch a Ride" game)

#### 9.4.3 Audio System

- High-quality voice synthesis using Amazon Polly
- Multi-layered caching for optimal performance
- Language-specific voice selection
- Gender-appropriate voice assignment based on character

## 10. Success Metrics

### 10.1 User Engagement

- Session length
- Return rate
- Completion rate for levels

### 10.2 Learning Effectiveness

- Mastery of phrases and patterns
- Ability to construct novel sentences
- Speed of response in timed challenges

### 10.3 Retention

- 30-day retention rate
- 90-day retention rate
- Subscription renewal rate (if applicable)

## 11. Future Considerations

### 11.1 Additional Languages

- Expansion to Asian languages (Japanese, Chinese, Korean, etc.)
- Expansion to other Languages (Arabic, Hindi, Hebrew,etc.)
- Support for less common languages based on user demand

### 11.2 Advanced Game Modes

- Role-playing scenarios
- Real-time A.I. Conversation practice

### 11.3 AI Integration

- Personalized learning paths
- Natural language processing for speech recognition
- Dynamic difficulty adjustment

## 12. Implementation Roadmap

### Phase 1: Core Experience

- Match and Memory + Go Fish games
- Three initial languages
- Basic progression system

### Phase 2: Expansion

- War game implementation
- Additional languages
- Enhanced progression system

### Phase 3: Advanced Features

- Catch a Ride implementation
- Speech recognition
- Community features

## 13. Technical Requirements

The app will be built using modern development practices including:

- TypeScript for type safety
- Expo for cross-platform compatibility
- EAS Build system for deployment
- Responsive design for various device sizes
- Backend API for audio processing and caching
- Secure authentication system for API access

## 14. Deployment Strategy

- Internal testing followed by closed beta
- Phased rollout to app stores
- Continuous integration and delivery pipeline
- Regular updates with new content and features
- Backend deployment on Render with automated scaling
