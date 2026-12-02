// Type definitions for @dcmjs-org/video

/**
 * MP4 information structure containing video metadata needed for DICOM encapsulation
 */
export interface Mp4Info {
  /** Height of the video frame in pixels */
  rows: number;
  /** Width of the video frame in pixels */
  columns: number;
  /** Total number of frames in the video */
  numberOfFrames: number;
  /** Frame rate in frames per second */
  frameRate: number;
  /** Cine rate (rounded frame rate) */
  cineRate: number;
  /** Frame time in milliseconds as a string */
  frameTime: string;
  /** Codec identifier (e.g., "avc1", "avc3") */
  codec: string;
  /** AVC profile identifier (for H.264) */
  profileIdc: number | null;
  /** AVC level identifier (for H.264) */
  levelIdc: number | null;
  /** Transfer syntax UID for DICOM encapsulation */
  transferSyntaxUID: string | null;
  /** Total length of the MP4 file in bytes */
  mp4ByteLength: number;
}

/**
 * Options for video encapsulation
 */
export interface VideoEncapsulationOptions {
  /** Override DICOM attributes */
  overrides?: Record<string, any>;
  /** Fragment size in bytes (default: 256 MiB) */
  fragmentBytes?: number;
  /** Instance options for dataset creation */
  instance?: Record<string, any>;
}

/**
 * Result of video event source creation
 */
export interface VideoEventSourceResult {
  /** Function to run the event stream */
  run: (listener: VideoEventListener) => Promise<void>;
  /** MP4 information */
  info: Mp4Info;
  /** Dataset shell without PixelData */
  dataset: Record<string, any>;
}

/**
 * Video event listener interface
 */
export interface VideoEventListener {
  /** Start an element in the DICOM stream */
  startElement(tag: string, options: { vr: string; length: number }): void;
  /** Start a binary fragment */
  startBinary(options: { encapsulated: boolean }): void;
  /** Emit a binary fragment */
  binaryFragment(fragment: ArrayBuffer | Uint8Array): void;
  /** End the binary section */
  endBinary(): void;
  /** End an element */
  endElement(): void;
  /** End the dataset */
  endDataSet(): void;
  /** Await drain for backpressure control */
  awaitDrain(): Promise<void>;
  /** Set drain function for backpressure control */
  setDrain(fn: () => void): void;
}

/**
 * Parse MP4 header information without decoding pixels
 * @param input - MP4 bytes or random-access reader
 * @returns Promise resolving to MP4 information
 */
export function parseMp4Info(
  input: Uint8Array | ArrayBuffer | {
    size: number;
    read: (offset: number, length: number) => Promise<Uint8Array>;
  }
): Promise<Mp4Info>;

/**
 * Create a video event source for streaming encapsulation
 * @param input - MP4 bytes or random-access reader
 * @param options - Encapsulation options
 * @returns Promise resolving to event source result
 */
export function createVideoEventSource(
  input: Uint8Array | ArrayBuffer | {
    size: number;
    read: (offset: number, length: number) => Promise<Uint8Array>;
  },
  options?: VideoEncapsulationOptions
): Promise<VideoEventSourceResult>;

/**
 * Build dataset shell for a Video Photographic Image instance
 * @param mp4Info - MP4 information from parseMp4Info
 * @param options - Encapsulation options
 * @returns Naturalized dataset without PixelData
 */
export function buildVideoDataset(
  mp4Info: Mp4Info,
  options?: VideoEncapsulationOptions
): Record<string, any>;

/**
 * Wrap MP4 bytes into a naturalized video instance (buffered approach)
 * @param mp4Bytes - MP4 bytes
 * @param options - Encapsulation options
 * @returns Promise resolving to naturalized dataset
 */
export function encapsulateVideo(
  mp4Bytes: ArrayBuffer | Uint8Array,
  options?: VideoEncapsulationOptions
): Promise<Record<string, any>>;

/**
 * Extract verbatim video stream from a naturalized video instance
 * @param dataset - Naturalized video dataset
 * @returns Object containing extracted bytes and metadata
 */
export function extractEncapsulatedVideo(
  dataset: Record<string, any>
): {
  bytes: Uint8Array;
  transferSyntaxUID: string | undefined;
  declaredLength: number | null;
};

/**
 * Normalize fragment byte size for encapsulation
 * @param fragmentBytes - Fragment size in bytes
 * @returns Normalized fragment size
 */
export function normalizeFragmentBytes(fragmentBytes?: number): number;

/** Default fragment size (256 MiB) */
export const DEFAULT_FRAGMENT_BYTES: number;

/** Video Photographic SOP Class UID */
export const VIDEO_PHOTOGRAPHIC_SOP_CLASS_UID: string;

// Export the internal modules to provide complete type information
export * from "./image/index.js";
export * from "./encapsulated/index.js";
export * from "./eventStream/fromVideo.js";