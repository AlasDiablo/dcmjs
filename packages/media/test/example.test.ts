// Example demonstrating usage of types from @dcmjs-org/media

// This file shows how to use the types exported by the @dcmjs-org/media package.
// The types are re-exported from other packages in the dcmjs ecosystem.

// 1. DecodedImage type (from @dcmjs-org/imaging)
const decodedImage = {
  pixels: new Uint8Array(100),
  rows: 10,
  columns: 10,
  samplesPerPixel: 1,
  photometricInterpretation: 'MONOCHROME2',
  bitsAllocated: 8,
  bitsStored: 8,
  highBit: 7,
  pixelRepresentation: 1,
  numberOfFrames: 1
};

// 2. BuildImageOptions type (from @dcmjs-org/imaging)
const buildImageOptions = {
  baseDicom: {},
  lossy: true,
  encapsulated: {
    transferSyntaxUID: '1.2.840.10008.1.2.4.50',
    frames: [new Uint8Array(100)]
  }
};

// 3. JpegInfo type (from @dcmjs-org/imaging)
const jpegInfo = {
  rows: 100,
  columns: 100,
  samplesPerPixel: 1,
  bitsAllocated: 8,
  bitsStored: 8,
  photometricInterpretation: 'MONOCHROME2',
  transferSyntaxUID: '1.2.840.10008.1.2.4.50',
  sofMarker: 0xC0
};

// 4. DicomDirDataset and DicomDirOptions types (from @dcmjs-org/dicomdir)
const dicomDirDataset = {
  // This would be populated with actual DICOMDIR data
  FileSet: []
};

const dicomDirOptions = {
  writeByteRange: true,
  writeInstanceSize: false
};

// 5. EncapsulatedDocumentBase and EncapsulatedPdfBase types (from @dcmjs-org/encapsulated)
const encapsulatedDocumentBase = {
  // This would be populated with actual data
};

const encapsulatedPdfBase = {
  // This would be populated with actual data
};

console.log('All types demonstrated successfully!');