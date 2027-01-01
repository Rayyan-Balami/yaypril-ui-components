import {
  inputGroupBoxClass,
  inputGroupIconButtonClass,
} from "@/components/ui/input-group/variants";
import { cn } from "@/lib/ui/utils";

/** The box around the password and its button. */
export const passwordInputClass = cn(inputGroupBoxClass, "gap-2");

/** The button that shows and hides the password. */
export const passwordInputToggleClass = cn(
  inputGroupIconButtonClass,
  // The field fades already.
  "group/toggle disabled:opacity-100 data-disabled:opacity-100",
);

/** The eye, there while the password is hidden. */
export const passwordInputShowClass = "group-data-visible/toggle:hidden";

/** The crossed eye, there while the password shows. */
export const passwordInputHideClass = "hidden group-data-visible/toggle:block";
