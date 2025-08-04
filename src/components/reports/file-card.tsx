"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { downloadStorageFile } from "@/lib/storage-helper";
import { IconDownload, IconLoaderQuarter } from "@tabler/icons-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "../ui/badge";

export default function FileCard({
  name,
  path,
  type,
}: {
  name: string;
  path: string;
  type: string;
}) {
  const [loading, setLoading] = useState(false);

  const handleDownload = () => {
    toast.promise(downloadStorageFile(path), {
      loading: "Downloading file...",
      success: (success) => {
        if (success) {
          return <p>Successfully downloaded file.</p>;
        }
        return <p className="text-red-500">Failed to download file.</p>;
      },
      error: "Error downloading files. Please contact admin.",
      duration: 5000,
      finally: () => setLoading(false),
      position: "top-right",
    });
  };
  return (
    <Card className="rounded-md transition ease-in-out duration-150 cursor-pointer hover:bg-gray-50 group hover:scale-105 hover:shadow-lg">
      <CardHeader className="flex flex-col justify-between items-baseline gap-1">
        <Badge
          className="text-xs"
          variant={type == "CLEAN" ? "default" : "outline"}
        >
          {type}
        </Badge>
        <div className="w-full flex justify-between items-center">
          <CardTitle className="text-sm font-light">{name}</CardTitle>
          <Button
            variant="ghost"
            onClick={handleDownload}
            className="cursor-pointer"
          >
            {loading ? (
              <IconLoaderQuarter
                className="size-4 shrink-0 animate-spin"
                aria-hidden="true"
              />
            ) : (
              <IconDownload className="size-4 shrink-0" aria-hidden="true" />
            )}
          </Button>
        </div>
      </CardHeader>
    </Card>
  );
}
