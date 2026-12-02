/**
 * Type definitions for NaturalizedListener.js
 */

import { EventStreamListener } from "./EventStreamListener";

export interface NaturalizedListenerOptions {
    cardinalityViolationPolicy?: "preserve" | "discardExtra" | "warnAndPreserve" | "warnAndDiscardExtra" | "recordAndPreserve" | "recordAndDiscardExtra" | "throw";
    binaryAs?: "ArrayBuffer" | "Uint8Array";
}

export class NaturalizedListener extends EventStreamListener {
    result: any;
    meta: any;
    violations: any[];
    constructor(options?: NaturalizedListenerOptions, ...filters: any[]);
}