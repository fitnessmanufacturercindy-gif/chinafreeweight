export const GA_PRODUCTION_HOST = "www.chinafreeweight.com";
export const DEFAULT_GA_MEASUREMENT_ID = "G-R7F2WHC617";

export function getGaMeasurementId() {
  return process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || DEFAULT_GA_MEASUREMENT_ID;
}
