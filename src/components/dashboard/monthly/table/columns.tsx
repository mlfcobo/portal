import { DataTableColumnHeader } from "@/components/common/column-header";
import LoadingIndicator from "@/components/common/link-loading-indicator";
import { TypeMonthlyConsumption } from "@/lib/schema/usage";
import { toMonthName } from "@/lib/utils";

import { ColumnDef, createColumnHelper } from "@tanstack/react-table";
import Link from "next/link";

const columnHelper = createColumnHelper<TypeMonthlyConsumption>();

export const columns = [
  columnHelper.accessor("month", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Month" />
    ),
    enableSorting: true,
    meta: {
      className: "text-left",
    },
    cell: ({ row }) => {
      return (
        <span className="select-all font-medium text-black ">
          {toMonthName(row.original.month)}
        </span>
      );
    },
  }),
  columnHelper.accessor("year", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Year" />
    ),
    enableSorting: true,
    meta: {
      className: "text-left",
    },
    cell: ({ row }) => {
      return <span className="select-all text-black">{row.original.year}</span>;
    },
  }),
  columnHelper.accessor("kwh_total", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Energy Consumed (kWh)" />
    ),
    enableSorting: false,
    meta: {
      className: "text-left",
    },
    cell: ({ row }) => {
      return (
        <span className="select-all font-medium font-mono">
          {row.original.kwh_total.toLocaleString()}
        </span>
      );
    },
  }),
  columnHelper.accessor("kvarh_total", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Reactive Energy (kvarh)" />
    ),
    enableSorting: false,
    meta: {
      className: "text-left",
    },
    cell: ({ row }) => {
      return (
        <span className="select-all font-medium font-mono">
          {row.original.kvarh_total.toLocaleString()}
        </span>
      );
    },
  }),
  {
    id: "actions",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Actions" />
    ),
    cell: ({ row }) => {
      const { customer_sein, year, month } = row.original;
      const path = `/customers/${customer_sein}/${year}/${month}`;

      return (
        <Link
          href={path}
          prefetch={false}
          className="flex items-center gap-0.5 w-full justify-between"
        >
          <LoadingIndicator />
        </Link>
      );
    },
  },
] as ColumnDef<TypeMonthlyConsumption>[];
