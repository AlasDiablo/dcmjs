/**
 * Type definitions for fromDataSet.js
 */

import { EventStreamListener } from "./EventStreamListener";

export interface DataSet {
    meta?: any;
    dict?: any;
}

export async function fromDataSet(dataset: DataSet, listener: EventStreamListener): Promise<void>;
export function emitEntry(listener: EventStreamListener, tag: string, entry: any): void;