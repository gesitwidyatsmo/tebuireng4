import crypto from "node:crypto";
import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const R2_ALLOWED_FOLDERS = [
  "gallery",
  "kabar",
  "hero",
  "units",
  "leaders",
] as const;

export type R2Folder = (typeof R2_ALLOWED_FOLDERS)[number];

export const R2_ALLOWED_MIME_TYPES = [
  "image/webp",
  "image/jpeg",
  "image/png",
  "image/avif",
] as const;

export type R2AllowedMimeType = (typeof R2_ALLOWED_MIME_TYPES)[number];

export const R2_MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB

const MIME_TO_EXT: Record<R2AllowedMimeType, string> = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/avif": "avif",
};

interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  publicUrl: string;
}

function getR2Config(): R2Config {
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const bucketName = process.env.R2_BUCKET_NAME?.trim();
  const publicUrl = process.env.R2_PUBLIC_URL?.trim().replace(/\/+$/, "");

  if (
    !accountId ||
    !accessKeyId ||
    !secretAccessKey ||
    !bucketName ||
    !publicUrl
  ) {
    throw new Error(
      "Konfigurasi Cloudflare R2 belum lengkap (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, R2_PUBLIC_URL).",
    );
  }

  return { accountId, accessKeyId, secretAccessKey, bucketName, publicUrl };
}

export function isR2Configured(): boolean {
  return Boolean(
    process.env.R2_ACCOUNT_ID?.trim() &&
      process.env.R2_ACCESS_KEY_ID?.trim() &&
      process.env.R2_SECRET_ACCESS_KEY?.trim() &&
      process.env.R2_BUCKET_NAME?.trim() &&
      process.env.R2_PUBLIC_URL?.trim(),
  );
}

let cachedS3Client: S3Client | null = null;

function getR2Client(): S3Client {
  if (cachedS3Client) return cachedS3Client;

  const config = getR2Config();
  cachedS3Client = new S3Client({
    region: "auto",
    endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });

  return cachedS3Client;
}

export function buildR2ObjectKey(
  folder: R2Folder,
  contentType: R2AllowedMimeType,
): string {
  const now = new Date();
  const year = String(now.getUTCFullYear());
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const ext = MIME_TO_EXT[contentType];
  return `${folder}/${year}/${month}/${crypto.randomUUID()}.${ext}`;
}

export function getR2PublicUrl(key: string): string {
  const { publicUrl } = getR2Config();
  return `${publicUrl}/${key.replace(/^\/+/, "")}`;
}

export async function createPresignedUploadUrl(params: {
  folder: R2Folder;
  contentType: R2AllowedMimeType;
  contentLength: number;
  expiresInSeconds?: number;
}): Promise<{ uploadUrl: string; key: string; publicUrl: string }> {
  if (params.contentLength <= 0 || params.contentLength > R2_MAX_FILE_BYTES) {
    throw new Error(
      `Ukuran file harus antara 1 byte dan ${R2_MAX_FILE_BYTES / (1024 * 1024)} MB.`,
    );
  }

  const config = getR2Config();
  const client = getR2Client();
  const key = buildR2ObjectKey(params.folder, params.contentType);

  const command = new PutObjectCommand({
    Bucket: config.bucketName,
    Key: key,
    ContentType: params.contentType,
    ContentLength: params.contentLength,
    CacheControl: "public, max-age=31536000, immutable",
  });

  const uploadUrl = await getSignedUrl(client, command, {
    expiresIn: params.expiresInSeconds ?? 120,
  });

  return {
    uploadUrl,
    key,
    publicUrl: getR2PublicUrl(key),
  };
}

export async function deleteR2Object(key: string): Promise<void> {
  if (!key || !isR2Configured()) return;

  const config = getR2Config();
  const client = getR2Client();

  await client.send(
    new DeleteObjectCommand({
      Bucket: config.bucketName,
      Key: key,
    }),
  );
}
