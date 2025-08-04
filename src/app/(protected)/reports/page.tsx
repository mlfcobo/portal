import { DateSearchParamPicker } from "@/components/reports/date-filter";
import { loadDateSearchParams } from "@/lib/search-params";
import { createClient } from "@/lib/supabase/server";
import { format } from "date-fns";
import type { SearchParams } from "nuqs/server";

import BulkExportButton from "@/components/reports/bulk-export";
import FileCard from "@/components/reports/file-card";

type PageProps = {
  searchParams: Promise<SearchParams>;
};

type FileObject = {
  name: string;
  path: string;
  type: "RAW" | "CLEAN";
};

export default async function Page({ searchParams }: PageProps) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("customer_access")
    .select("customer_sein");
  const allowed = data?.map((s) => s.customer_sein) ?? [];

  const { date } = await loadDateSearchParams(searchParams);
  const selectedDate = date ?? new Date();
  const dateFilter = format(selectedDate, "MMMM_dd_yyyy").toUpperCase();

  const files: FileObject[] = [];

  const { data: clean_files } = await supabase.storage
    .from("reports")
    .list(`${dateFilter}/CLEAN`, {
      limit: 50,
      offset: 0,
    });

  if (clean_files && clean_files.length != 0) {
    clean_files.map((f) =>
      files.push({
        name: f.name,
        path: `${dateFilter}/CLEAN/${f.name}`,
        type: "CLEAN",
      })
    );
  }

  const { data: raw_files } = await supabase.storage
    .from("reports")
    .list(`${dateFilter}/RAW`, {
      limit: 50,
      offset: 0,
    });

  if (raw_files && raw_files.length != 0) {
    raw_files.map((f) =>
      files.push({
        name: f.name,
        path: `${dateFilter}/RAW/${f.name}`,
        type: "RAW",
      })
    );
  }

  const filtered = files.filter((f) => {
    const name = f.name.split(".")[0];
    return allowed.includes(name);
  });

  const paths = filtered.map((f) => `${dateFilter}/${f.type}/${f.name}`);

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-5xl flex flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-x-6 p-4">
          <DateSearchParamPicker />
          <BulkExportButton paths={paths} />
        </div>
        {filtered?.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 py-4 md:gap-6 md:py-6 p-4">
            {filtered?.map((file, idx) => (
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
