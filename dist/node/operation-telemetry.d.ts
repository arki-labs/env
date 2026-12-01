/**
 * Safe execution-boundary telemetry; never records paths, references, values, keys or raw causes.
 * A returned failure sets `failure.code`; the status is error for a throw, and for a returned failure
 * only when it is a fault (`isFault`, status 500 or higher). A 4xx leaves the status unset.
 */
export declare function nodeOperation<Value>(name: string, run: () => Value): Value;
//# sourceMappingURL=operation-telemetry.d.ts.map