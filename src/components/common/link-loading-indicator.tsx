"use client";

import { IconLoader } from "@tabler/icons-react";
import { useLinkStatus } from "next/link";

export default function LoadingIndicator() {
  const { pending } = useLinkStatus();
  return pending ? (
    <IconLoader size={16} className="animate-spin inline-block" />
  ) : (
    <span>View</span>
  );
}
