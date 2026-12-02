// Type definitions for @dcmjs-org/fhir package
// Generated based on analysis of the package structure and JSDoc comments

/**
 * FHIR Patient resource
 */
export interface FhirPatient {
  resourceType: "Patient";
  identifier?: FhirIdentifier[];
  name?: FhirHumanName[];
  birthDate?: string;
  gender?: "male" | "female" | "other" | "unknown";
}

/**
 * FHIR HumanName structure
 */
export interface FhirHumanName {
  family?: string;
  given?: string[];
  middle?: string[];
  prefix?: string[];
  suffix?: string[];
  text?: string;
}

/**
 * FHIR Identifier structure
 */
export interface FhirIdentifier {
  use?: "usual" | "official" | "temp" | "secondary" | "old";
  type?: FhirCodeableConcept;
  value: string;
}

/**
 * FHIR CodeableConcept structure
 */
export interface FhirCodeableConcept {
  coding?: FhirCoding[];
  text?: string;
}

/**
 * FHIR Coding structure
 */
export interface FhirCoding {
  system?: string;
  code: string;
  display?: string;
}

/**
 * FHIR ImagingStudy resource
 */
export interface FhirImagingStudy {
  resourceType: "ImagingStudy";
  status: "available" | "entered-in-error" | "partial" | "registered";
  numberOfSeries: number;
  numberOfInstances: number;
  identifier?: FhirIdentifier[];
  started?: string;
  description?: string;
  referrer?: FhirReference;
  subject?: FhirReference;
  modality?: FhirCoding[];
  series: FhirImagingStudySeries[];
}

/**
 * FHIR ImagingStudy Series
 */
export interface FhirImagingStudySeries {
  uid: string;
  number?: number;
  modality: FhirCoding;
  description?: string;
  started?: string;
  bodySite?: FhirCodeableConcept;
  laterality?: FhirCodeableConcept;
  numberOfInstances: number;
  instance?: FhirImagingStudyInstance[];
}

/**
 * FHIR ImagingStudy Instance
 */
export interface FhirImagingStudyInstance {
  uid: string;
  sopClass: FhirCoding;
  number?: number;
  numberOfFrames?: number;
  title?: string;
}

/**
 * FHIR DocumentReference resource
 */
export interface FhirDocumentReference {
  resourceType: "DocumentReference";
  status: "current" | "suppressed" | "entered-in-error";
  masterIdentifier?: FhirIdentifier;
  type?: FhirCodeableConcept;
  subject?: FhirReference;
  date?: string;
  description?: string;
  content: FhirDocumentReferenceContent[];
  context?: FhirDocumentReferenceContext;
}

/**
 * FHIR DocumentReference Content
 */
export interface FhirDocumentReferenceContent {
  attachment: FhirDocumentReferenceAttachment;
}

/**
 * FHIR DocumentReference Attachment
 */
export interface FhirDocumentReferenceAttachment {
  contentType: string;
  title?: string;
  size?: number;
  data?: string;
  url?: string;
}

/**
 * FHIR DocumentReference Context
 */
export interface FhirDocumentReferenceContext {
  related: FhirIdentifier[];
}

/**
 * FHIR Reference structure
 */
export interface FhirReference {
  reference: string;
  display?: string;
}

/**
 * Options for FHIR conversion functions
 */
export interface FhirOptions {
  fhirVersion?: "R4" | "R4B";
  subject?: FhirReference;
  includeData?: boolean;
}

/**
 * Result of FHIR conversion
 */
export interface FhirConversionResult {
  patient: FhirPatient | null;
  imagingStudy: FhirImagingStudy | null;
  documentReference: FhirDocumentReference | null;
}

/**
 * Bundle of FHIR resources
 */
export interface FhirBundle {
  resourceType: "Bundle";
  type: "collection";
  total: number;
  entry: FhirBundleEntry[];
}

export interface FhirBundleEntry {
  fullUrl: string;
  resource: FhirPatient | FhirImagingStudy | FhirDocumentReference;
}

/**
 * Convert DICOM dataset to FHIR resources
 */
export function toFhir(dataset: any, options?: FhirOptions): FhirConversionResult;

/**
 * Convert multiple DICOM datasets to a FHIR Bundle
 */
export function toBundle(datasets: any[], options?: FhirOptions): FhirBundle;

/**
 * Convert FHIR Patient to DICOM dataset attributes
 */
export function patientToDataset(patient: FhirPatient): {
  PatientName: string;
  PatientID: string;
  PatientBirthDate: string;
  PatientSex: string;
};

/**
 * Convert DICOM dataset to FHIR Patient
 */
export function patientFromDataset(dataset: any): FhirPatient | null;

/**
 * Convert DICOM dataset(s) to FHIR ImagingStudy
 */
export function imagingStudyFromDataset(dataset: any, options?: FhirOptions): FhirImagingStudy | null;
export function imagingStudyFromDatasets(datasets: any[], options?: FhirOptions): FhirImagingStudy | null;

/**
 * Convert DICOM dataset to FHIR DocumentReference
 */
export function documentReferenceFromDataset(dataset: any, options?: FhirOptions): FhirDocumentReference | null;

/**
 * Helper functions for FHIR conversion
 */
export const DICOM_UID_SYSTEM: string = "urn:ietf:rfc:3986";
export const DICOM_MODALITY_SYSTEM: string = "http://dicom.nema.org/resources/ontology/DCM";

export function uidToUrn(uid: any): string | null;
export function dicomDateTimeToIso(dicomDate: any, dicomTime: any, timezoneOffset: any): string | null;
export function dicomDateTimeToInstant(dicomDate: any, dicomTime: any, timezoneOffset: any): string | null;
export function parsePersonName(pnValue: any): {
  family: string;
  given: string;
  middle: string;
  prefix: string;
  suffix: string;
  text: string;
} | null;
export function personNameToHumanName(parsed: any): FhirHumanName | null;
export function sexToGender(dicomSex: any): "male" | "female" | "other" | "unknown";
export function genderToSex(gender: any): string;
export function humanNameToPersonName(humanName: FhirHumanName): string | null;
export function isoDateToDicom(isoDate: any): string | null;
export function modalityCoding(modalityCode: any): FhirCoding | null;
export function assertSupportedFhirVersion(options?: FhirOptions): "R4" | "R4B";