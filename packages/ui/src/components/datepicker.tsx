"use client";

import { Button } from "#/packages/ui/src/components/button";
import { Calendar } from "#/packages/ui/src/components/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "#/packages/ui/src/components/popover";
import { cn } from "#/packages/ui/src/lib/utils";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import * as React from "react";

export function DatePicker({
  onChange,
  value,
}: {
  onChange: (date: Date | undefined) => void;
  value?: Date | undefined;
}) {
  const [date, setDate] = React.useState<Date | undefined>(value);

  //TODO: Fix the auto focus issue
  return (
    <Popover>
      <PopoverTrigger asChild autoFocus={false}>
        <Button
          autoFocus={false}
          variant={"outline"}
          className={cn(
            "w-[280px] justify-start text-left font-normal",
            !date && "text-muted-foreground"
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {date ? format(date, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(date) => {
            setDate(date);
            onChange(date);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
