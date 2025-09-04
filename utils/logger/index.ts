import { logger as rnLogger } from 'react-native-logs';
import * as FileSystem from 'expo-file-system';

// Log levels
export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

// Log configuration
const config = {
  severity: __DEV__ ? 'debug' : 'warn', // Only show debug logs in development
  async: true,
  dateFormat: 'time',
  printLevel: true,
  printDate: true,
  enabled: true,
};

// Create the logger instance
const logger = rnLogger.createLogger(config);

// File logging configuration
const LOG_DIR = `${FileSystem.documentDirectory}logs/`;
const LOG_FILE = `${LOG_DIR}speaq-app.log`;
const MAX_LOG_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_LOG_FILES = 5;

// Initialize file logging
const initializeFileLogging = async (): Promise<void> => {
  try {
    // Create logs directory if it doesn't exist
    const dirInfo = await FileSystem.getInfoAsync(LOG_DIR);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(LOG_DIR, { intermediates: true });
    }

    // Check if we need to rotate logs
    await rotateLogsIfNeeded();
  } catch (error) {
    // Fallback to console if logger initialization fails
    console.error('Failed to initialize file logging:', error);
  }
};

// Rotate logs if the current log file is too large
const rotateLogsIfNeeded = async (): Promise<void> => {
  try {
    const logInfo = await FileSystem.getInfoAsync(LOG_FILE);

    if (logInfo.exists && logInfo.size && logInfo.size > MAX_LOG_SIZE) {
      // Rotate existing log files
      for (let i = MAX_LOG_FILES - 1; i > 0; i--) {
        const oldFile = `${LOG_FILE}.${i}`;
        const newFile = `${LOG_FILE}.${i + 1}`;

        const oldFileInfo = await FileSystem.getInfoAsync(oldFile);
        if (oldFileInfo.exists) {
          if (i === MAX_LOG_FILES - 1) {
            // Delete the oldest log file
            await FileSystem.deleteAsync(oldFile);
          } else {
            // Move to next number
            await FileSystem.moveAsync({ from: oldFile, to: newFile });
          }
        }
      }

      // Move current log to .1
      await FileSystem.moveAsync({ from: LOG_FILE, to: `${LOG_FILE}.1` });
    }
  } catch (error) {
    // Fallback to console if log rotation fails
    console.error('Failed to rotate logs:', error);
  }
};

// Write log entry to file
const writeToFile = async (level: string, message: string, data?: unknown): Promise<void> => {
  try {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] [${level.toUpperCase()}] ${message}`;
    const dataString = data ? ` ${JSON.stringify(data, null, 2)}` : '';
    const fullLogEntry = `${logEntry}${dataString}\n`;

    await FileSystem.writeAsStringAsync(LOG_FILE, fullLogEntry, {
      encoding: FileSystem.EncodingType.UTF8,
    });
  } catch (error) {
    // Fallback to console if file writing fails
    console.error('Failed to write to log file:', error);
  }
};

// Enhanced logger with file system integration
export const Logger = {
  debug: (message: string, data?: unknown): void => {
    logger.debug(message, data);
    if (!__DEV__) {
      writeToFile('debug', message, data);
    }
  },

  info: (message: string, data?: unknown): void => {
    logger.info(message, data);
    if (!__DEV__) {
      writeToFile('info', message, data);
    }
  },

  warn: (message: string, data?: unknown): void => {
    logger.warn(message, data);
    writeToFile('warn', message, data);
  },

  error: (message: string, error?: unknown): void => {
    logger.error(message, error);
    writeToFile('error', message, error);
  },

  // Utility method to get log files for debugging
  getLogFiles: async (): Promise<string[]> => {
    try {
      const dirInfo = await FileSystem.getInfoAsync(LOG_DIR);
      if (!dirInfo.exists) {
        return [];
      }

      const files = await FileSystem.readDirectoryAsync(LOG_DIR);
      return files.filter((file) => file.startsWith('speaq-app.log'));
    } catch (error) {
      // Fallback to console if getting log files fails
      console.error('Failed to get log files:', error);
      return [];
    }
  },

  // Utility method to clear all logs
  clearLogs: async (): Promise<void> => {
    try {
      const files = await Logger.getLogFiles();
      for (const file of files) {
        await FileSystem.deleteAsync(`${LOG_DIR}${file}`);
      }
    } catch (error) {
      // Fallback to console if clearing logs fails
      console.error('Failed to clear logs:', error);
    }
  },

  // Initialize the logger
  initialize: initializeFileLogging,
};

// Initialize file logging on import
Logger.initialize();

export default Logger;
