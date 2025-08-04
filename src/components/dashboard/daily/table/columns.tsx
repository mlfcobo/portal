import { DataTableColumnHeader } from "@/components/common/column-header";
import { TypeDailyConsumption } from "@/lib/schema/usage";

import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper<TypeDailyConsumption>();

export const columns = [
  columnHelper.accessor("date", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Date" />
    ),
    enableSorting: true,
    meta: {
      className: "text-left",
    },
    cell: ({ row }) => {
      return (
        <span className="select-all font-medium text-black ">
          {new Date(row.original.date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      );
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
  columnHelper.accessor("missing", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Missing Intervals" />
    ),
    enableSorting: false,
    meta: {
      className: "text-left",
    },
    cell: ({ row }) => {
      return (
        <span className="select-all font-medium">{row.original.missing}</span>
      );
    },
  }),
  columnHelper.accessor("duplicate", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Duplicate Intervals" />
    ),
    enableSorting: false,
    meta: {
      className: "text-left",
    },
    cell: ({ row }) => {
      return (
        <span className="select-all font-medium">{row.original.duplicate}</span>
      );
    },
  }),
  columnHelper.accessor("incorrect", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Incorrect Intervals" />
    ),
    enableSorting: false,
    meta: {
      className: "text-left",
    },
    cell: ({ row }) => {
      return (
        <span className="select-all font-medium">{row.original.incorrect}</span>
      );
    },
  }),
  columnHelper.accessor("outage", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Outage" />
    ),
    enableSorting: false,
    meta: {
      className: "text-left",
    },
    cell: ({ row }) => {
      return (
        <span className="select-all font-medium">{row.original.outage}</span>
      );
    },
  }),
] as ColumnDef<TypeDailyConsumption>[];
