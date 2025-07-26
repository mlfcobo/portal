"use client";

import { useEffect, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { IconExclamationCircle } from "@tabler/icons-react";

interface ErrorData {
  error: string;
  errorCode?: string;
  errorDescription?: string;
}

export function SignInAlert() {
  const [errorData, setErrorData] = useState<ErrorData | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.substring(1); // Remove "#"
      const params = new URLSearchParams(hash);

      const error = params.get("error");
      const errorCode = params.get("error_code");
      const errorDescription = params.get("error_description");

      if (error) {
        setErrorData({
          error,
          errorCode: errorCode ?? undefined,
          errorDescription: errorDescription ?? undefined,
        });

        // Optional: Remove the hash from URL after reading it
        window.history.replaceState(null, "", window.location.pathname);
      }
    }
  }, []);

  if (!errorData) return null;

  return (
    <Alert variant="destructive" className="mb-4">
      <IconExclamationCircle className="h-4 w-4" />
      <AlertTitle>{errorData.error}</AlertTitle>
      <AlertDescription>
        {errorData.errorDescription || "An unknown error occurred."}
        {errorData.errorCode && (
          <div className="mt-1 text-sm text-muted-foreground">
            Code: {errorData.errorCode}
          </div>
        )}
      </AlertDescription>
    </Alert>
  );
}
