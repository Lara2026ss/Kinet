import { cookies } from 'next/headers';
import crypto from 'node:crypto';

export type UserRole = 'admin' | 'developer' | 'member';

export interface UserSession {
  sessionId: string;
  userId: string;
  ipAddress: string;
  userAgent: string;
  createdAt: string;
  lastActiveAt: string;
}

export interface UserAccount {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  passwordHash: string;
  passwordSalt: string;
  avatarSeed: string;
  createdAt: string;
  isEmailVerified: boolean;
  preferences: {
    telemetryOptIn: boolean;
    notifyOnRelease: boolean;
    developerMode: boolean;
  };
  apiKeys: {
    id: string;
    keyPrefix: string;
    keyHash: string;
    name: string;
    createdAt: string;
  }[];
}

// -----------------------------------------------------------------------------
// TIENDA EN MEMORIA / PERSISTENCIA SERVIDOR (PROTEGIDA)
// -----------------------------------------------------------------------------

// Semilla criptográfica segura con PBKDF2 (100,000 iteraciones, SHA-512)
function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
}

// Bootstrap an administrator only from server-side environment configuration.
// There are deliberately no built-in account passwords or sample API keys.
const initialAdminEmail = process.env.ALVRYX_ADMIN_EMAIL?.trim().toLowerCase();
const initialAdminPassword = process.env.ALVRYX_ADMIN_PASSWORD;
const INITIAL_USERS: UserAccount[] = [];

if (initialAdminEmail && initialAdminPassword && initialAdminPassword.length >= 16) {
  const passwordSalt = crypto.randomBytes(16).toString('hex');
  INITIAL_USERS.push({
    id: `usr_admin_${crypto.randomBytes(8).toString('hex')}`,
    email: initialAdminEmail,
    name: 'ALVRYX Administrator',
    role: 'admin',
    passwordSalt,
    passwordHash: hashPassword(initialAdminPassword, passwordSalt),
    avatarSeed: initialAdminEmail,
    createdAt: new Date().toISOString(),
    isEmailVerified: true,
    preferences: { telemetryOptIn: false, notifyOnRelease: true, developerMode: true },
    apiKeys: [],
  });
}

// Estructuras en memoria para sesiones y rate-limiting
const USERS_MAP = new Map<string, UserAccount>(INITIAL_USERS.map((u) => [u.id, u]));
const SESSIONS_MAP = new Map<string, UserSession>();
const FAILED_ATTEMPTS = new Map<string, { count: number; lockedUntil: number }>();
const PASSWORD_RESETS = new Map<string, { token: string; expiresAt: number }>();

export const COOKIE_NAME = 'alvryx_session';

// -----------------------------------------------------------------------------
// CONTROLADORES DE AUTENTICACIÓN Y SEGURIDAD
// -----------------------------------------------------------------------------

/**
 * Verifica si una IP o correo se encuentra bloqueado por fuerza bruta
 */
export function isRateLimited(identifier: string): boolean {
  const attempt = FAILED_ATTEMPTS.get(identifier);
  if (!attempt) return false;
  if (Date.now() < attempt.lockedUntil) {
    return true;
  }
  FAILED_ATTEMPTS.delete(identifier);
  return false;
}

export function recordFailedAttempt(identifier: string) {
  const current = FAILED_ATTEMPTS.get(identifier) || { count: 0, lockedUntil: 0 };
  current.count += 1;
  if (current.count >= 5) {
    // Bloqueo temporal por 15 minutos tras 5 fallos consecutivos
    current.lockedUntil = Date.now() + 15 * 60 * 1000;
  }
  FAILED_ATTEMPTS.set(identifier, current);
}

export function resetFailedAttempts(identifier: string) {
  FAILED_ATTEMPTS.delete(identifier);
}

/**
 * Autentica un usuario con email y contraseña, verificando hashes con salt
 */
export async function authenticateUser(
  email: string,
  pass: string,
  ipAddress: string,
  userAgent: string
): Promise<{ ok: boolean; user?: UserAccount; session?: UserSession; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();

  if (isRateLimited(cleanEmail) || isRateLimited(ipAddress)) {
    return {
      ok: false,
      error: 'Demasiados intentos fallidos. Acceso temporalmente bloqueado por 15 minutos.',
    };
  }

  // Buscar usuario por correo
  const user = Array.from(USERS_MAP.values()).find((u) => u.email.toLowerCase() === cleanEmail);
  if (!user) {
    recordFailedAttempt(cleanEmail);
    recordFailedAttempt(ipAddress);
    return { ok: false, error: 'Credenciales inválidas o cuenta no encontrada' };
  }

  const computedHash = hashPassword(pass, user.passwordSalt);
  if (computedHash !== user.passwordHash) {
    recordFailedAttempt(cleanEmail);
    recordFailedAttempt(ipAddress);
    return { ok: false, error: 'Credenciales inválidas' };
  }

  // Éxito: restablecer contadores de fallos
  resetFailedAttempts(cleanEmail);
  resetFailedAttempts(ipAddress);

  // Crear sesión de alta seguridad
  const sessionId = `sess_${crypto.randomBytes(32).toString('hex')}`;
  const now = new Date().toISOString();
  const session: UserSession = {
    sessionId,
    userId: user.id,
    ipAddress,
    userAgent,
    createdAt: now,
    lastActiveAt: now,
  };

  SESSIONS_MAP.set(sessionId, session);

  return { ok: true, user, session };
}

/**
 * Registra una nueva cuenta de usuario
 */
export async function registerUser(
  email: string,
  name: string,
  pass: string
): Promise<{ ok: boolean; user?: UserAccount; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();

  // Validaciones
  if (!cleanEmail.includes('@') || cleanEmail.length < 5) {
    return { ok: false, error: 'Dirección de correo electrónico inválida' };
  }
  if (pass.length < 8) {
    return { ok: false, error: 'La contraseña debe contener al menos 8 caracteres' };
  }

  const existing = Array.from(USERS_MAP.values()).find((u) => u.email.toLowerCase() === cleanEmail);
  if (existing) {
    return { ok: false, error: 'Ya existe una cuenta registrada con este correo electrónico' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPassword(pass, salt);
  const userId = `usr_${crypto.randomBytes(8).toString('hex')}`;

  const newUser: UserAccount = {
    id: userId,
    email: cleanEmail,
    name: name.trim() || 'Desarrollador ALVRYX',
    role: 'developer',
    passwordSalt: salt,
    passwordHash,
    avatarSeed: name || cleanEmail,
    createdAt: new Date().toISOString(),
    isEmailVerified: true, // Auto-verificado para entorno local controlado
    preferences: {
      telemetryOptIn: false,
      notifyOnRelease: true,
      developerMode: true,
    },
    apiKeys: [],
  };

  USERS_MAP.set(userId, newUser);

  return { ok: true, user: newUser };
}

/**
 * Recupera el usuario y sesión actualmente autenticados mediante cookie HTTP-Only
 */
export async function getCurrentSession(): Promise<{ user: UserAccount; session: UserSession } | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(COOKIE_NAME);

  if (!sessionCookie?.value) return null;

  const session = SESSIONS_MAP.get(sessionCookie.value);
  if (!session) return null;

  const user = USERS_MAP.get(session.userId);
  if (!user) return null;

  // Actualizar última actividad
  session.lastActiveAt = new Date().toISOString();

  return { user, session };
}

/**
 * Destruye una sesión
 */
export function terminateSession(sessionId: string) {
  SESSIONS_MAP.delete(sessionId);
}

/**
 * Obtiene todas las sesiones activas de un usuario
 */
export function getUserSessions(userId: string): UserSession[] {
  return Array.from(SESSIONS_MAP.values()).filter((s) => s.userId === userId);
}

/**
 * Genera un token de recuperación de contraseña
 */
export function generatePasswordResetToken(email: string): string | null {
  const user = Array.from(USERS_MAP.values()).find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return null;

  const token = crypto.randomBytes(24).toString('hex');
  PASSWORD_RESETS.set(user.id, {
    token,
    expiresAt: Date.now() + 60 * 60 * 1000, // 1 hora de validez
  });

  return token;
}

/**
 * Crea una nueva API Key para el usuario
 */
export function createApiKeyForUser(userId: string, keyName: string): { keyString: string; keyId: string } | null {
  const user = USERS_MAP.get(userId);
  if (!user) return null;

  const secret = crypto.randomBytes(20).toString('hex');
  const keyPrefix = `nx_${secret.slice(0, 6)}`;
  const keyString = `${keyPrefix}_${secret}`;
  const keyHash = crypto.createHash('sha256').update(keyString).digest('hex');
  const keyId = `key_${crypto.randomBytes(6).toString('hex')}`;

  user.apiKeys.push({
    id: keyId,
    keyPrefix,
    keyHash,
    name: keyName || 'Clave de API',
    createdAt: new Date().toISOString(),
  });

  return { keyString, keyId };
}

/**
 * Revoca una API Key de usuario
 */
export function revokeApiKey(userId: string, keyId: string): boolean {
  const user = USERS_MAP.get(userId);
  if (!user) return false;
  const initialLength = user.apiKeys.length;
  user.apiKeys = user.apiKeys.filter((k) => k.id !== keyId);
  return user.apiKeys.length < initialLength;
}

/**
 * Obtiene todos los usuarios (para panel de administración)
 */
export function getAllUsersAdmin(): Omit<UserAccount, 'passwordHash' | 'passwordSalt'>[] {
  return Array.from(USERS_MAP.values()).map(({ passwordHash: _h, passwordSalt: _s, ...rest }) => rest);
}
