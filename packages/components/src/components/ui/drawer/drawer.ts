import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** The bar that shows a Drawer can be dragged. */
const drawerGrip = definePrimitive({
  name: "drawer-grip",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(drawerGrip, {
  root: "yp-drawer-grip",
});

/** The title and description at the top of a Drawer. */
const drawerHeader = definePrimitive({
  name: "drawer-header",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(drawerHeader, {
  root: "yp-drawer-header",
});

/** The actions at the bottom of a Drawer. */
const drawerFooter = definePrimitive({
  name: "drawer-footer",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(drawerFooter, {
  root: "yp-drawer-footer",
});
