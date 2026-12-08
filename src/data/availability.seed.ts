import type { Availability } from "@/lib/types";

/**
 * Fallback availability used until AVAILABILITY_API_URL is configured.
 * Every unit not listed here shows as not available.
 */
export const SEED_AVAILABILITY: Availability = {
  source: "seed",
  updatedAt: "2026-12-08T00:00:00.000Z",
  open: [
    { number: 12, status: "soon", expected: "2026-11-30", source: "notice" },
    { number: 18, status: "soon", expected: "2026-11-30", source: "lease-end" },
    { number: 33, status: "soon" },
    { number: 68, status: "available" },
    { number: 76, status: "available" },
    { number: 80, status: "soon", expected: "2026-10-31", source: "notice" },
    { number: 88, status: "soon", expected: "2026-11-30", source: "lease-end" },
    { number: 92, status: "available" },
    { number: 95, status: "available" },
    { number: 98, status: "soon", expected: "2026-04-30", source: "lease-end" },
    { number: 111, status: "soon", expected: "2026-11-30", source: "notice" },
    { number: 119, status: "soon", expected: "2026-12-01", source: "notice" },
    { number: 123, status: "available" },
    { number: 135, status: "available" },
    { number: 139, status: "soon", expected: "2027-01-01", source: "lease-end" },
    { number: 146, status: "soon" },
    { number: 152, status: "soon" },
    { number: 158, status: "soon" },
    { number: 167, status: "soon", expected: "2026-10-31", source: "notice" },
    { number: 171, status: "soon" },
    { number: 199, status: "available" },
    { number: 201, status: "available" },
  ],
};
