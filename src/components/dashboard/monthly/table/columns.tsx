import { DataTableColumnHeader } from "@/components/data-table/column-header";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TypeMonthlyConsumption } from "@/lib/schema/usage";
import { toMonthName } from "@/lib/utils";

import { IconDotsVertical } from "@tabler/icons-react";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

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
      <DataTableColumnHeader column={column} title="Energy Consumed (kwh)" />
    ),
    enableSorting: false,
    meta: {
      className: "text-left",
    },
    cell: ({ row }) => {
      return (
        <span className="select-all font-medium">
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
        <span className="select-all font-medium">
          {row.original.kvarh_total.toLocaleString()}
        </span>
      );
    },
  }),
  {
    id: "actions",
    cell: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="data-[state=open]:bg-muted text-muted-foreground flex size-8"
            size="icon"
          >
            <IconDotsVertical />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-32">
          <DropdownMenuItem>View</DropdownMenuItem>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
] as ColumnDef<TypeMonthlyConsumption>[];
