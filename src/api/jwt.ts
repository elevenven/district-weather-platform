import { SignJWT, importPKCS8 } from 'jose';

/**
 * 和风天气 JWT Token 生成模块
 *
 * 使用 EdDSA (Ed25519) 算法签发 JWT，用于 Bearer Token 认证。
 * 内置 Token 缓存：有效期内复用，过期前 60 秒自动刷新。
 */

const KEY_ID = import.meta.env.VITE_QWEATHER_KEY_ID as string;
const PROJECT_ID = import.meta.env.VITE_QWEATHER_PROJECT_ID as string;
const PRIVATE_KEY_B64 = import.meta.env.VITE_QWEATHER_PRIVATE_KEY as string;

/** Token 有效时长（秒） */
const TOKEN_LIFETIME = 900; // 15 分钟

/** 提前刷新的缓冲时间（秒） */
const REFRESH_BUFFER = 60;

/** 缓存的 Token 及其过期时间 */
let cachedToken: string | null = null;
let cachedExpiry = 0; // Unix 秒

/**
 * 将 Base64 编码的 PKCS#8 私钥转换为 PEM 格式
 */
function toPem(base64Key: string): string {
  return `-----BEGIN PRIVATE KEY-----\n${base64Key}\n-----END PRIVATE KEY-----`;
}

/**
 * 获取 JWT Token（自动缓存 & 刷新）
 *
 * - 若缓存未过期，直接返回
 * - 若缓存即将过期或已过期，重新签发
 */
export async function getJwtToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000);

  // 缓存有效且未接近过期，直接返回
  if (cachedToken && now < cachedExpiry - REFRESH_BUFFER) {
    return cachedToken;
  }

  // 签发新 Token
  const pem = toPem(PRIVATE_KEY_B64);
  const privateKey = await importPKCS8(pem, 'EdDSA');

  const iat = now - 30; // 回拨 30 秒，防止时钟偏差
  const exp = iat + TOKEN_LIFETIME;

  const token = await new SignJWT({ sub: PROJECT_ID, iat, exp })
    .setProtectedHeader({ alg: 'EdDSA', kid: KEY_ID })
    .sign(privateKey);

  // 更新缓存
  cachedToken = token;
  cachedExpiry = exp;

  return token;
}

/**
 * 检查 JWT 凭据是否已配置
 */
export function isCredentialsConfigured(): boolean {
  return (
    !!KEY_ID &&
    KEY_ID !== 'your_key_id_here' &&
    !!PROJECT_ID &&
    PROJECT_ID !== 'your_project_id_here' &&
    !!PRIVATE_KEY_B64 &&
    PRIVATE_KEY_B64 !== 'your_private_key_here'
  );
}
