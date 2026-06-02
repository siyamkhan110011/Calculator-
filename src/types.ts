export interface VaultFile {
  id: string;
  name: string;
  type: 'photo' | 'video' | 'pdf' | 'document';
  size: number;
  data: string; // base64 or object URL
  isEncrypted: boolean;
  addedAt: string;
}

export interface PrivateContact {
  id: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
}

export interface LauncherApp {
  id: string;
  name: string;
  packageName: string;
  icon: string; // key of lucide icon
  isHidden: boolean;
  category: string;
}

export interface AndroidFileCode {
  fileName: string;
  filePath: string;
  language: string;
  description: string;
  content: string;
}
