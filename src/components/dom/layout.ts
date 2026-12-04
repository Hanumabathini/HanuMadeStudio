/**
 * Portrait phones have no side column: the camera re-frames the subject into
 * the upper half (beats.ts adaptShotsForAspect) and every block docks to the
 * bottom, full width, over a soft ink scrim.
 */
export const MOBILE_DOCK = "max-md:inset-x-5 max-md:bottom-[9vh] max-md:!w-auto";
