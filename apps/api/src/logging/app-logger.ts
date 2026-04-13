import { LoggerService } from '@nestjs/common';
import fs from 'node:fs';
import path from 'node:path';

type LogLevel = 'error' | 'warn' | 'log' | 'debug' | 'verbose';

function ensureDir(dir: string) {
  fs.mkdirSync(dir, { recursive: true });
}

function toLoggableError(err: Error) {
  return {
    name: err.name,
    message: err.message,
    stack: err.stack,
  };
}

function safeStringify(value: unknown) {
  try {
    return JSON.stringify(value, (_k, v) => {
      if (v instanceof Error) return toLoggableError(v);
      return v as unknown;
    });
  } catch (e) {
    return JSON.stringify({
      msg: 'log serialization failed',
      err: e instanceof Error ? toLoggableError(e) : String(e),
    });
  }
}

export class AppLogger implements LoggerService {
  private readonly out: fs.WriteStream;
  private readonly level: LogLevel;

  constructor() {
    const logDir = process.env.LOG_DIR ?? path.join(process.cwd(), 'logs');
    ensureDir(logDir);
    const logFile = path.join(logDir, 'api.log');
    this.out = fs.createWriteStream(logFile, { flags: 'a' });
    this.level = (process.env.LOG_LEVEL as LogLevel | undefined) ?? 'log';
  }

  log(message: unknown, ...optionalParams: unknown[]) {
    this.write('log', message, optionalParams);
  }

  error(message: unknown, ...optionalParams: unknown[]) {
    this.write('error', message, optionalParams);
  }

  warn(message: unknown, ...optionalParams: unknown[]) {
    this.write('warn', message, optionalParams);
  }

  debug(message: unknown, ...optionalParams: unknown[]) {
    this.write('debug', message, optionalParams);
  }

  verbose(message: unknown, ...optionalParams: unknown[]) {
    this.write('verbose', message, optionalParams);
  }

  private write(level: LogLevel, message: unknown, optionalParams: unknown[]) {
    const line = safeStringify({
      level,
      time: new Date().toISOString(),
      msg: message,
      optionalParams,
    });

    process.stdout.write(`${line}\n`);
    this.out.write(`${line}\n`);
  }
}
