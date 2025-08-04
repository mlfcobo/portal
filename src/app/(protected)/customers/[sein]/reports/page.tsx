import { DateSearchParamPicker } from "@/components/reports/date-filter";
import { loadDateSearchParams } from "@/lib/search-params";
import { createClient } from "@/lib/supabase/server";
import { format } from "date-fns";
import type { SearchParams } from "nuqs/server";

import BulkExportButton from "@/components/reports/bulk-export";
import FileCard from "@/components/reports/file-card";

type PageProps = {
  params: Promise<{ sein: string }>;
  searchParams: Promise<SearchParams>;
};

export default async function Page({ params, searchParams }: PageProps) {
  const { sein } = await params;

  const { date } = await loadDateSearchParams(searchParams);
  const selectedDate = date ?? new Date();
  const dateFilter = format(selectedDate, "MMMM_dd_yyyy").toUpperCase();

  const files = [];

  const supabase = await createClient();
  const { data: clean } = await supabase.storage
    .from("reports")
    .list(`${dateFilter}/CLEAN`, {
      search: sein,
      limit: 1,
    });

  if (clean && clean.length != 0) {
    files.push({
      name: clean[0].name,
      path: `${dateFilter}/CLEAN/${clean[0].name}`,
      type: "CLEAN",
    });
  }

  const { data: raw } = await supabase.storage
    .from("reports")
    .list(`${dateFilter}/RAW`, {
      search: sein,
      limit: 1,
    });

  if (raw && raw.length != 0) {
    files.push({
      name: raw[0].name,
      path: `${dateFilter}/RAW/${raw[0].name}`,
      type: "RAW",
    });
  }

  const paths = files.map((f) => `${dateFilter}/${f.type}/${f.name}`);

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-5xl flex flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-x-6 p-4">
          <DateSearchParamPicker />
          <BulkExportButton paths={paths} />
        </div>
        {files?.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 py-4 md:gap-6 md:py-6 p-4">
            {files?.map((file, idx) => (
              <FileCard
                key={idx}
                name={file.name}
                path={file.path}
                type={file.type}
              />
            ))}
          </div>
        ) : (
          <p>No files available.</p>
        )}
      </div>
    </div>
  );
}
