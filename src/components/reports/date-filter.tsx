"use client";

import { format } from "date-fns";

import { CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useQueryStates } from "nuqs";
import { dateSearchParams } from "@/lib/search-params";
import { useDebouncedCallback } from "use-debounce";
import { useState } from "react";

export function DateSearchParamPicker({
  className,
}: React.HTMLAttributes<HTMLDivElement>) {
  const [{ date: selectedDate }, setSelectedDate] = useQueryStates(
    dateSearchParams,
    {
      shallow: false,
    }
  );

  const [date, setDate] = useState<Date>(selectedDate ?? new Date());

  const debouncedSetRangeValue = useDebouncedCallback((value) => {
    setSelectedDate({ date: value });
  }, 500);

  const handleChange = (day: Date) => {
    setDate((prev) => {
      debouncedSetRangeValue(day);
      return day;
    });
  };

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "m-w-[210px] w-fit justify-start text-left text-xs font-normal h-10",
              "border-dashed px-2 py-1.5"
            )}
          >
            <CalendarIcon className="size-4" />
            {date ? format(date, "LLL dd, y") : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-fit p-0" align="start">
          <Calendar
            mode="single"
            defaultMonth={date}
            selected={date}
            onDayClick={handleChange}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
