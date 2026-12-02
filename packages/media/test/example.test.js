// Example demonstrating how to use the @dcmjs-org/media package

// The media package re-exports types and functions from other dcmjs packages:
// - @dcmjs-org/imaging for image handling
// - @dcmjs-org/encapsulated for PDF/video encapsulation  
// - @dcmjs-org/dicomdir for DICOMDIR building

// Example usage of the types and functions available in @dcmjs-org/media:

// 1. Using DecodedImage type (from @dcmjs-org/imaging)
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

// 2. Using functions from the media namespace
// Note: Actual usage would require proper setup of dcmjs package
console.log('This demonstrates the structure and types available in @dcmjs-org/media');

// 3. Functions that are available:
// - media.buildDicomDirDataset()
// - media.writeDicomDir()
// - encapsulated.encapsulatePdf()
// - encapsulated.encapsulateVideo()
// - image.buildImageDataset()
// - createVideoEventSource()

console.log('Example usage of @dcmjs-org/media types and structure demonstrated');