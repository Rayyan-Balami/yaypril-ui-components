import { buttonVariants } from "@/components/ui/button/variants";
import { popupClass } from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";

/** The field and its popup, under each other. */
export const datePickerClass = "flex w-full max-w-full flex-col gap-2";

/** The popup: the calendar, and what you put beside it. */
export const datePickerContentClass = cn(
  "z-50 flex max-h-(--available-height) max-w-(--available-width) origin-(--transform-origin) flex-col gap-3 overflow-y-auto overscroll-contain rounded-lg p-3 sm:flex-row sm:items-start",
  popupClass,
  "data-[presentation=sheet]:sm:justify-center",
);

/** The calendar in it. A narrow screen has room for one month. */
export const datePickerCalendarClass =
  "max-sm:[&_[data-slot=calendar-grid]~[data-slot=calendar-grid]]:hidden";

/** Your content: a column before the calendar, or under it on a narrow screen, where it wraps and does not widen the popup. */
export const datePickerAsideClass =
  "w-0 min-w-full sm:order-first sm:w-32 sm:min-w-0 sm:self-stretch";

/** The format of a date. */
export const datePickerHintClass = "text-sm text-muted-foreground tabular-nums";

/** A quick option. It fills while its date is chosen. */
export const datePickerPresetClass = cn(
  buttonVariants({ variant: "ghost", size: "sm" }),
  "font-normal data-selected:border-secondary data-selected:bg-secondary sm:justify-start",
);

/** The quick options: a column of buttons, or a combobox on a narrow screen. */
export const datePickerPresetsClass =
  "flex items-center gap-1 sm:h-full sm:flex-col sm:items-stretch";

/** The combobox. */
export const datePickerPresetsComboboxClass = "min-w-0 flex-1 sm:hidden";

/** The option that removes the date, at the end of the column. */
export const datePickerPresetsClearClass = cn(
  buttonVariants({ variant: "ghost", size: "sm" }),
  "h-8 w-auto font-normal text-muted-foreground data-empty:invisible sm:mt-auto sm:w-full sm:justify-start",
);
