import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/web";

/** A mark on the corner of an Avatar, such as its status. */
const avatarBadge = definePrimitive({
  name: "avatar-badge",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(avatarBadge, {
  root: "yp-avatar-badge",
});

/** Avatars that overlap, with a count of the rest. */
const avatarGroup = definePrimitive({
  name: "avatar-group",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}), count: slot({}) }),
});

createParts(avatarGroup, {
  root: "yp-avatar-group",
  count: "yp-avatar-group-count",
});
