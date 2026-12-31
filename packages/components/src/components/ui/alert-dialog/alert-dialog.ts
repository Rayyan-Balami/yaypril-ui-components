import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** The media, the title and the description of an AlertDialog. */
const alertDialogHeader = definePrimitive({
  name: "alert-dialog-header",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(alertDialogHeader, {
  root: "yp-alert-dialog-header",
});

/** An icon or a picture in the header of an AlertDialog. */
const alertDialogMedia = definePrimitive({
  name: "alert-dialog-media",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(alertDialogMedia, {
  root: "yp-alert-dialog-media",
});

/** The answers at the bottom of an AlertDialog. */
const alertDialogFooter = definePrimitive({
  name: "alert-dialog-footer",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(alertDialogFooter, {
  root: "yp-alert-dialog-footer",
});
