/**
 * DICOMDIR (Media Storage Directory, PS3.10) building and writing
 * 
 * This module turns a flat file-set description into the PATIENT/STUDY/SERIES/leaf
 * record hierarchy with real byte offsets, serialized in one pass.
 */

/**
 * A directory entry representing a DICOM file
 */
export interface DirectoryEntry {
  /** The file ID components (path components) */
  referencedFileID: string[];
  
  /** The SOP Class UID of the referenced file */
  sopClassUid: string;
  
  /** The SOP Instance UID of the referenced file */
  sopInstanceUid: string;
  
  /** The Transfer Syntax UID of the referenced file */
  transferSyntaxUid: string;
  
  /** Patient information */
  patient: {
    /** Patient ID */
    PatientID: string;
    /** Patient Name */
    PatientName?: string;
  };
  
  /** Study information */
  study: {
    /** Study Instance UID */
    StudyInstanceUID: string;
    /** Study Date */
    StudyDate?: string;
    /** Study Time */
    StudyTime?: string;
    /** Study Description */
    StudyDescription?: string;
    /** Accession Number */
    AccessionNumber?: string;
    /** Study ID */
    StudyID?: string;
  };
  
  /** Series information */
  series: {
    /** Series Instance UID */
    SeriesInstanceUID: string;
    /** Modality */
    Modality?: string;
    /** Series Number */
    SeriesNumber?: number;
  };
  
  /** Instance information */
  instance?: {
    /** Instance Number */
    InstanceNumber?: number;
  };
  
  /** Record type (defaults to "IMAGE") */
  recordType?: string;
}

/**
 * Options for building DICOMDIR dataset
 */
export interface BuildOptions {
  /** File set ID */
  fileSetID?: string;
  
  /** Allow non-conforming file IDs (ISO 9660 level 1) */
  allowNonConformingFileIDs?: boolean;
}

/**
 * Result of building a DICOMDIR dataset
 */
export interface BuildResult {
  /** The constructed dataset */
  dataset: any;
  
  /** Links between directory records for offset calculation */
  links: Array<{
    next: number | null;
    child: number | null;
  }>;
  
  /** Root indices in the record hierarchy */
  rootIndices: number[];
}

/**
 * Build a DICOMDIR dataset from flat entries
 * 
 * @param entries - Flat file-set entries
 * @param options - Build options
 * @returns The constructed dataset with links and root indices
 */
export function buildDicomDirDataset(
  entries?: DirectoryEntry[], 
  options?: BuildOptions
): BuildResult;

/**
 * Write a complete DICOMDIR file from flat entries
 * 
 * @param entries - Flat file-set entries
 * @param options - Build options including fileSetUID
 * @returns The DICOMDIR file bytes as ArrayBuffer
 */
export function writeDicomDir(
  entries?: DirectoryEntry[], 
  options?: BuildOptions & { fileSetUID?: string }
): ArrayBuffer;

/**
 * Media Storage Directory SOP Class UID
 */
export const MEDIA_STORAGE_DIRECTORY_SOP_CLASS_UID: string;