/**
 * Minimal Cloudflare Pages Functions and D1 typings.
 *
 * Keeping these local avoids shipping a runtime dependency just for types.
 * They describe only the surface this app uses.
 */

export interface D1Result<T = unknown> {
  results?: T[];
  success: boolean;
  meta?: Record<string, unknown>;
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(columnName?: string): Promise<T | null>;
  run<T = unknown>(): Promise<D1Result<T>>;
  all<T = unknown>(): Promise<D1Result<T>>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]>;
}

export interface Env {
  DB?: D1Database;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  SESSION_SECRET?: string;
  APP_ORIGIN?: string;
  ALLOW_DEV_LOGIN?: string;
}

export interface EventContext<E = Env, P extends string = string> {
  request: Request;
  env: E;
  params: Record<P, string>;
  data: Record<string, unknown>;
  next: () => Promise<Response>;
  waitUntil: (promise: Promise<unknown>) => void;
}

export type PagesFunction<E = Env, P extends string = string> = (
  context: EventContext<E, P>,
) => Response | Promise<Response>;
