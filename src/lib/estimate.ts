/** Limits shared by the estimate form (browser) and /api/estimate (server). */
export const MAX_FILES = 8;
/** Stays under the ~4.5 MB request limit of serverless hosts; the browser shrinks photos before sending. */
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
