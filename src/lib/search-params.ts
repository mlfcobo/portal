import { parseAsIsoDate } from "@/lib/parsers";
import { createLoader } from "nuqs/server";

export const dateSearchParams = {
  date: parseAsIsoDate,
};

export const loadDateSearchParams = createLoader(dateSearchParams);
