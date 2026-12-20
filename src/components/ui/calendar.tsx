
"use client";

import * as React from "react";
import { cn } from "cn";

import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
  type Locale,
} from "react-day-picker";

import { Button, buttonVariants } from "@/components/ui/button";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
} from "lucide-react";

type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
};

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: CalendarProps) {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      {...props}
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      locale={locale}
      className={cn(
        "wikendia-calendar group/calendar bg-background p-3",
        className
      )}
      formatters={{
        ...formatters,
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, {
            month: "short",
          }),
      }}
      classNames={{
        ...defaultClassNames,

        root: cn("w-fit", defaultClassNames.root),

        months: cn(
          "relative flex flex-col gap-5 md:flex-row",
          defaultClassNames.months
        ),

        month: cn(
          "flex w-full flex-col gap-4",
          defaultClassNames.month
        ),

        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav
        ),

        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "wikendia-calendar-nav-button size-9 p-0",
          defaultClassNames.button_previous
        ),

        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "wikendia-calendar-nav-button size-9 p-0",
          defaultClassNames.button_next
        ),

        month_caption: cn(
          "flex h-9 w-full items-center justify-center px-10 text-sm font-semibold",
          defaultClassNames.month_caption
        ),

        dropdowns: cn(
          "flex h-9 w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns
        ),

        dropdown_root: cn(
          "relative rounded-md",
          defaultClassNames.dropdown_root
        ),

        dropdown: cn(
          "absolute inset-0 bg-popover opacity-0",
          defaultClassNames.dropdown
        ),

        caption_label: cn(
          "select-none font-semibold",
          captionLayout === "label"
            ? "text-sm"
            : "flex items-center gap-1 rounded-md text-sm [&>svg]:size-3.5",
          defaultClassNames.caption_label
        ),

        month_grid: cn(
          "w-full border-collapse",
          defaultClassNames.month_grid
        ),

        weekdays: cn("flex", defaultClassNames.weekdays),

        weekday: cn(
          "flex-1 py-2 text-center text-xs font-medium select-none",
          defaultClassNames.weekday
        ),

        week: cn("mt-1 flex w-full", defaultClassNames.week),

        week_number_header: cn(
          "w-9 select-none",
          defaultClassNames.week_number_header
        ),

        week_number: cn(
          "text-xs select-none",
          defaultClassNames.week_number
        ),

        day: cn(
          "relative aspect-square h-10 w-full p-0 text-center",
          defaultClassNames.day
        ),

        range_start: cn(
          "wikendia-calendar-range-start",
          defaultClassNames.range_start
        ),

        range_middle: cn(
          "wikendia-calendar-range-middle",
          defaultClassNames.range_middle
        ),

        range_end: cn(
          "wikendia-calendar-range-end",
          defaultClassNames.range_end
        ),

        today: cn(
          "wikendia-calendar-today",
          defaultClassNames.today
        ),

        outside: cn(
          "wikendia-calendar-outside",
          defaultClassNames.outside
        ),

        disabled: cn(
          "wikendia-calendar-disabled",
          defaultClassNames.disabled
        ),

        hidden: cn("invisible", defaultClassNames.hidden),

        ...classNames,
      }}
      components={{
        ...components,

        Root: components?.Root ??
          (({ className, rootRef, ...rootProps }) => (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...rootProps}
            />
          )),

        Chevron: components?.Chevron ??
          (({ className, orientation, ...chevronProps }) => {
            if (orientation === "left") {
              return (
                <ChevronLeftIcon
                  className={cn("size-4", className)}
                  {...chevronProps}
                />
              );
            }

            if (orientation === "right") {
              return (
                <ChevronRightIcon
                  className={cn("size-4", className)}
                  {...chevronProps}
                />
              );
            }

            return (
              <ChevronDownIcon
                className={cn("size-4", className)}
                {...chevronProps}
              />
            );
          }),

        DayButton: components?.DayButton ??
          ((dayButtonProps) => (
            <CalendarDayButton
              locale={locale}
              {...dayButtonProps}
            />
          )),

        WeekNumber: components?.WeekNumber ??
          (({ children, ...weekNumberProps }) => (
            <td {...weekNumberProps}>
              <div className="flex size-9 items-center justify-center text-center text-xs">
                {children}
              </div>
            </td>
          )),
      }}
    />
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & {
  locale?: Partial<Locale>;
}) {
  const ref = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (modifiers.focused) {
      ref.current?.focus();
    }
  }, [modifiers.focused]);

  return (
    <Button
      {...props}
      ref={ref}
      type="button"
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
          ? "true"
          : undefined
      }
      data-range-start={
        modifiers.range_start ? "true" : undefined
      }
      data-range-end={
        modifiers.range_end ? "true" : undefined
      }
      data-range-middle={
        modifiers.range_middle ? "true" : undefined
      }
      data-today={modifiers.today ? "true" : undefined}
      className={cn(
        "wikendia-calendar-day",
        "relative z-10 flex aspect-square size-auto w-full min-w-9",
        "items-center justify-center rounded-full border-0 p-0",
        "font-normal leading-none",
        className
      )}
    />
  );
}

export { Calendar, CalendarDayButton };
