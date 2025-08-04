"use client";

import { Button } from "@/components/ui/button";
import { downloadStorageFiles } from "@/lib/storage-helper";
import { IconDownload, IconLoaderQuarter } from "@tabler/icons-react";
import { useState } from "react";
import { toast } from "sonner";

export default function BulkExportButton({ paths }: { paths: string[] }) {
  const [loading, setLoading] = useState(false);

  const handleBulkExport = async () => {
    if (paths.length == 0) {
      return;
    }
    setLoading(true);
    toast.promise(downloadStorageFiles(paths), {
      loading: `Downloading ${paths.length} files...`,
      success: (data) => {
        const { success, failed } = data;
        return (
          <div className="flex flex-col">
            {success !== 0 && (
              <p>
                Successfully downloaded {success}
                {success == 1 ? " file" : " files"}.
              </p>
            )}
            {failed !== 0 && (
              <p className="text-red-500">
                Failed to download {failed} {failed == 1 ? " file" : " files"}.
              </p>
            )}
          </div>
        );
      },
      error: "Error downloading files. Please contact admin.",
      duration: 5000,
      finally: () => setLoading(false),
      position: "top-right",
    });
  };
  return (
    <Button
      className="gap-x-2 px-2 py-1.5 text-sm sm:text-xs flex cursor-pointer"
      onClick={handleBulkExport}
      disabled={paths.length == 0 || loading}
    >
      {loading ? (
        <IconLoaderQuarter
          className="size-4 shrink-0 animate-spin"
          aria-hidden="true"
        />
      ) : (
        <IconDownload className="size-4 shrink-0" aria-hidden="true" />
      )}
      Export
    </Button>
  );
}
