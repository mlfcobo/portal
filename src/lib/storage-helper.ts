import { createClient } from "./supabase/client";

import JSZip from "jszip";

export const downloadStorageFiles = async (
  files: string[]
): Promise<{ success: number; failed: number }> => {
  const supabase = createClient();

  const { data, error } = await supabase.storage
    .from("reports")
    .createSignedUrls(files, 60, { download: true });

  if (error) {
    console.error("Error generating signed URL:", error);
    return { success: 0, failed: files.length };
  }

  console.log({ data });

  // Download each file and preserve folder structure in zip
  const zip = new JSZip();
  const filename = new Date().toISOString();
  const mainFolder = zip.folder(filename);
  let success = 0;
  const successFiles: string[] = [];
  let failed = 0;
  const failedFiles: string[] = [];
  await Promise.all(
    data.map(async (file) => {
      try {
        const response = await fetch(file.signedUrl);
        if (!response.ok) throw new Error(`HTTP error ${response.status}`);
        const blob = await response.blob();
        mainFolder?.file(file.path as string, blob);
        success += 1;
        successFiles.push(file.path || "");
      } catch (err) {
        console.error("Error fetching file:", err);
        failed += 1;
        failedFiles.push(file.path || "");
      }
    })
  );

  console.log({ success });
  console.log({ successFiles });
  console.log({ failed });
  console.log({ failedFiles });

  // Generate the zip file and trigger download
  const zipBlob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(zipBlob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `REPORT-${filename}.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  return { success, failed };
};

export const downloadStorageFile = async (path: string): Promise<boolean> => {
  const supabase = createClient();

  const { data, error } = await supabase.storage
    .from("reports")
    .createSignedUrl(path, 60, {
      download: true,
    });

  if (error) {
    return false;
  }

  const a = document.createElement("a");
  a.href = data?.signedUrl;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  return true;
};
