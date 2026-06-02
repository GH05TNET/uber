export interface KeystoreConfig {
  id: string;
  name: string;
  file: File | null;
  fileName: string;
  alias: string;
  password: string;
  keyPassword: string;
  isCustom: boolean; // false for embedded debug keystore
}

export interface ApkItem {
  id: string;
  name: string;
  size: number;
  file: File | null;
  status: 'idle' | 'processing' | 'signed' | 'error';
  progress: number;
}

export interface SignerOptions {
  allowResign: boolean;
  debug: boolean;
  dryRun: boolean;
  overwrite: boolean;
  skipZipAlign: boolean;
  onlyVerify: boolean;
  verbose: boolean;
  verifySha256: string;
  zipAlignPath: string;
  lineagePath: string;
  outPath: string;
  useCustomJar: boolean;
  jarName: string;
}
