"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

// import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface Props {
  date?: Date;
  setDate: (value: Date | undefined) => void;
}

export function DatePicker({ date, setDate }: Props) {
  // const [date, setDate] = React.useState<Date>();

  return (
    <Popover>
      <PopoverTrigger asChild className="w-full">
        <Button
          variant="outline"
          data-empty={!date}
          className="w-full justify-start font-normal data-[empty=true]:text-muted-foreground text-left"
        >
          <CalendarIcon />
          {date ? format(date, "dd,MM,yyyy") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          disabled={{ before: new Date() }}
        />
      </PopoverContent>
    </Popover>
  );
}
