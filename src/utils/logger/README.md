# Speaq App Logging System

This directory contains the centralized logging system for the Speaq app, built using `react-native-logs` and `expo-file-system`.

## Features

- **Centralized Logging**: All logging goes through a single `Logger` instance
- **File System Integration**: Logs are automatically saved to device storage
- **Log Rotation**: Automatic log rotation when files exceed 5MB
- **Development vs Production**: Different log levels for development and production
- **Structured Logging**: Support for structured data alongside log messages

## Usage

### Basic Logging

```typescript
import { Logger } from '@/src/utils/logger';

// Different log levels
Logger.debug('Debug message', { someData: 'value' });
Logger.info('Info message', { userId: 123 });
Logger.warn('Warning message', { error: 'Something went wrong' });
Logger.error('Error message', errorObject);
```

### Log Levels

- **DEBUG**: Detailed information for debugging (development only)
- **INFO**: General information about app flow
- **WARN**: Warning messages for potential issues
- **ERROR**: Error messages for actual problems

### File System Features

- Logs are stored in `${FileSystem.documentDirectory}logs/speaq-app.log`
- Automatic log rotation when files exceed 5MB
- Maximum of 5 log files are kept (speaq-app.log, speaq-app.log.1, etc.)
- Logs are written asynchronously to avoid blocking the main thread

### Utility Methods

```typescript
// Get list of log files
const logFiles = await Logger.getLogFiles();

// Clear all log files
await Logger.clearLogs();
```

## Configuration

The logger is configured differently for development and production:

- **Development**: Shows debug, info, warn, and error logs in console
- **Production**: Only shows warn and error logs, saves all logs to files

## Migration from console.log

All `console.log()` and `console.error()` calls have been replaced with the new logging system:

- `console.log()` → `Logger.info()` or `Logger.debug()`
- `console.error()` → `Logger.error()`
- `console.warn()` → `Logger.warn()`

## File Structure

```bash
utils/logger/
├── index.ts          # Main logger implementation
└── README.md         # This documentation
```

## Dependencies

- `react-native-logs`: Core logging functionality
- `expo-file-system`: File system operations for log persistence
