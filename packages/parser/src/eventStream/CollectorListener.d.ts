/**
 * Type definitions for CollectorListener.js
 */

import { EventStreamListener } from "./EventStreamListener";

export class CollectorListener extends EventStreamListener {
    result: { meta: any; dict: any };
    constructor(...filters: any[]);
}