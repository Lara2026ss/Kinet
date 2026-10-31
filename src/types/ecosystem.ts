export type ProductStatus = 'In Development' | 'Experimental' | 'Beta' | 'Available' | 'Archived';
export type VisibilityMode = 'public' | 'private';
export type ReleaseChannel = 'stable' | 'beta' | 'nightly';

export interface Product {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  status: ProductStatus;
  isPublished: boolean;
  visibility: VisibilityMode;
  currentStableArtifactId?: string;
  currentStablePublicationId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReleaseArtifact {
  id: string;
  productId: string;
  version: string;
  storagePath: string;
  canonicalDownloadUrl: string;
  sha256: string;
  fileSizeBytes: number;
  mimeType: string;
  magicBytesSignature: string;
  architecture: 'x64' | 'arm64' | 'universal' | 'web';
  uploadedAt: string;
}

export interface ReleasePublication {
  id: string;
  artifactId: string;
  productId: string;
  channel: ReleaseChannel;
  isPublished: boolean;
  visibility: VisibilityMode;
  releaseNotesMarkdown: string;
  publishedAt: string;
  withdrawnAt?: string | null;
  withdrawalReason?: string;
}

export interface SupportTicket {
  id: string;
  name: string;
  email: string;
  category: 'bug_report' | 'feature_request' | 'installation_help' | 'general_inquiry';
  subject: string;
  message: string;
  status: 'open' | 'in_review' | 'resolved';
  createdAt: string;
}
