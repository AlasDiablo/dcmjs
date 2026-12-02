// Test file to validate TypeScript definitions for @dcmjs-org/video
// This file should compile without errors if our definitions are correct

import {
  parseMp4Info,
  createVideoEventSource,
  buildVideoDataset,
  encapsulateVideo,
  extractEncapsulatedVideo,
  Mp4Info,
  VideoEncapsulationOptions,
  VideoEventSourceResult,
  VideoEventListener
} from "./src/index.js";

// Test that we can import and use the types correctly
async function testTypes() {
  // Test Mp4Info interface
  const info: Mp4Info = {
    rows: 48,
    columns: 64,
    numberOfFrames: 12,
    frameRate: 60,
    cineRate: 60,
    frameTime: "16.666667",
    codec: "avc1",
    profileIdc: 100,
    levelIdc: 42,
    transferSyntaxUID: "1.2.840.10008.1.2.4.104.1",
    mp4ByteLength: 1000
  };

  // Test VideoEncapsulationOptions interface
  const options: VideoEncapsulationOptions = {
    overrides: { SeriesDescription: "Test" },
    fragmentBytes: 256 * 1024 * 1024,
    instance: {}
  };

  // Test that functions can be called with correct types
  const testBytes = new Uint8Array(100);
  
  try {
    // This should compile without errors
    const parsedInfo = await parseMp4Info(testBytes);
    
    const eventSourceResult: VideoEventSourceResult = await createVideoEventSource(
      testBytes,
      options
    );
    
    const dataset = buildVideoDataset(info, options);
    
    const encapsulatedDataset = await encapsulateVideo(testBytes, options);
    
    const extracted = extractEncapsulatedVideo(dataset);
    
    console.log("All types compiled successfully");
  } catch (error) {
    console.error("Type validation failed:", error);
  }
}

// Test event listener interface
const mockListener: VideoEventListener = {
  startElement: (tag, options) => {},
  startBinary: (options) => {},
  binaryFragment: (fragment) => {},
  endBinary: () => {},
  endElement: () => {},
  endDataSet: () => {},
  awaitDrain: async () => {},
  setDrain: (fn) => {}
};

console.log("Type definitions validation complete");