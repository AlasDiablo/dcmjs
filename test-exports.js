// Test that we can import and use all main exports from dcmjs
import dcmjs from './build/dcmjs.js';
import { DICOMWEB, data, async, derivations, normalizers, anonymizer, parser, imaging, media } from './build/dcmjs.js';

console.log('dcmjs module imported successfully');
console.log('DICOMWEB:', typeof DICOMWEB);
console.log('data:', typeof data);
console.log('async:', typeof async);
console.log('derivations:', typeof derivations);
console.log('normalizers:', typeof normalizers);
console.log('anonymizer:', typeof anonymizer);
console.log('parser:', typeof parser);
console.log('imaging:', typeof imaging);
console.log('media:', typeof media);

// Test core functionality
console.log('Testing basic dcmjs object');
console.log('dcmjs.DICOMWEB:', typeof dcmjs.DICOMWEB);
console.log('dcmjs.data:', typeof dcmjs.data);
console.log('dcmjs.async:', typeof dcmjs.async);