import { wedding } from "@/data/wedding";
import { weddingCalendarResponse } from "@/lib/calendar";

export function GET() {
  return weddingCalendarResponse(wedding, "en");
}
