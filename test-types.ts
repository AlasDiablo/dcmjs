// Test TypeScript compilation of the dcmjs.d.ts definitions
import type { Dcmjs } from './dcmjs.d.ts';
import dcmjs from './build/dcmjs.js';

// Test that we can access all main exports
const testDcmjs: Dcmjs = dcmjs as any;

// These should compile without errors
console.log('DICOMWEB:', typeof testDcmjs.DICOMWEB);
console.log('data:', typeof testDcmjs.data);
console.log('async:', typeof testDcmjs.async);
console.log('derivations:', typeof testDcmjs.derivations);
console.log('normalizers:', typeof testDcmjs.normalizers);
console.log('anonymizer:', typeof testDcmjs.anonymizer);
console.log('parser:', typeof testDcmjs.parser);
console.log('imaging:', typeof testDcmjs.imaging);
console.log('media:', typeof testDcmjs.media);

// Test core module exports
const testData = testDcmjs.data;
const testAsync = testDcmjs.async;
const testDerivations = testDcmjs.derivations;
const testNormalizers = testDcmjs.normalizers;
const testAnonymizer = testDcmjs.anonymizer;