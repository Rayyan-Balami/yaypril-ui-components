/**
 * Semantic icon registry.
 * Only this file talks to the icon library (Remix Icon, remixicon.com).
 * Swap imports here to change libraries later. SVGs of our own are components in svg/.
 */

import caretDown from "remixicon/icons/Arrows/arrow-down-s-fill.svg?raw";
import arrowLeft from "remixicon/icons/Arrows/arrow-left-line.svg?raw";
import caretLeft from "remixicon/icons/Arrows/arrow-left-s-fill.svg?raw";
import chevronLeft from "remixicon/icons/Arrows/arrow-left-s-line.svg?raw";
import arrowRight from "remixicon/icons/Arrows/arrow-right-line.svg?raw";
import caretRight from "remixicon/icons/Arrows/arrow-right-s-fill.svg?raw";
import chevronRight from "remixicon/icons/Arrows/arrow-right-s-line.svg?raw";
import caretUp from "remixicon/icons/Arrows/arrow-up-s-fill.svg?raw";
import arrowsHorizontal from "remixicon/icons/Arrows/expand-horizontal-s-line.svg?raw";
import chevronsUpDown from "remixicon/icons/Arrows/expand-up-down-line.svg?raw";
import calendar from "remixicon/icons/Business/calendar-line.svg?raw";
import dot from "remixicon/icons/Design/circle-fill.svg?raw";
import panelLeft from "remixicon/icons/Design/layout-left-2-line.svg?raw";
import panelRight from "remixicon/icons/Design/layout-right-2-line.svg?raw";
import terminal from "remixicon/icons/Development/terminal-box-line.svg?raw";
import monitor from "remixicon/icons/Device/computer-line.svg?raw";
import copy from "remixicon/icons/Document/file-copy-line.svg?raw";
import file from "remixicon/icons/Document/file-line.svg?raw";
import fileText from "remixicon/icons/Document/file-text-line.svg?raw";
import markdown from "remixicon/icons/Document/markdown-line.svg?raw";
import claude from "remixicon/icons/Logos/claude-line.svg?raw";
import chatgpt from "remixicon/icons/Logos/openai-line.svg?raw";
import fitScreen from "remixicon/icons/Media/fullscreen-line.svg?raw";
import bell from "remixicon/icons/Media/notification-3-line.svg?raw";
import volumeOff from "remixicon/icons/Media/volume-mute-line.svg?raw";
import volume from "remixicon/icons/Media/volume-up-line.svg?raw";
import box from "remixicon/icons/Others/box-3-line.svg?raw";
import plus from "remixicon/icons/System/add-line.svg?raw";
import warning from "remixicon/icons/System/alert-line.svg?raw";
import check from "remixicon/icons/System/check-line.svg?raw";
import close from "remixicon/icons/System/close-line.svg?raw";
import eye from "remixicon/icons/System/eye-line.svg?raw";
import eyeOff from "remixicon/icons/System/eye-off-line.svg?raw";
import info from "remixicon/icons/System/information-line.svg?raw";
import circleNotch from "remixicon/icons/System/loader-4-line.svg?raw";
import lock from "remixicon/icons/System/lock-line.svg?raw";
import dotsThree from "remixicon/icons/System/more-line.svg?raw";
import refresh from "remixicon/icons/System/refresh-line.svg?raw";
import search from "remixicon/icons/System/search-line.svg?raw";
import share from "remixicon/icons/System/share-2-line.svg?raw";
import shield from "remixicon/icons/System/shield-line.svg?raw";
import minus from "remixicon/icons/System/subtract-line.svg?raw";
import zoomIn from "remixicon/icons/System/zoom-in-line.svg?raw";
import zoomOut from "remixicon/icons/System/zoom-out-line.svg?raw";
import emoji from "remixicon/icons/User & Faces/emotion-line.svg?raw";
import user from "remixicon/icons/User & Faces/user-line.svg?raw";
import moon from "remixicon/icons/Weather/moon-line.svg?raw";
import sun from "remixicon/icons/Weather/sun-line.svg?raw";
import Angular from "./svg/Angular.astro";
import Astro from "./svg/Astro.astro";
import GitHub from "./svg/GitHub.astro";
import React from "./svg/React.astro";
import Solid from "./svg/Solid.astro";
import Svelte from "./svg/Svelte.astro";
import Vue from "./svg/Vue.astro";

/** Friendly name → a raw 24 × 24 SVG, or a component from svg/. Add new icons here with plain names. */
export const icons = {
  angular: Angular,
  "arrow-left": arrowLeft,
  "arrow-right": arrowRight,
  "arrows-horizontal": arrowsHorizontal,
  astro: Astro,
  bell,
  calendar,
  "caret-down": caretDown,
  "caret-left": caretLeft,
  "caret-right": caretRight,
  "caret-up": caretUp,
  check,
  copy,
  "chevron-left": chevronLeft,
  "chevron-right": chevronRight,
  "chevrons-up-down": chevronsUpDown,
  chatgpt,
  claude,
  close,
  dot,
  emoji,
  eye,
  "eye-off": eyeOff,
  file,
  "file-text": fileText,
  box,
  github: GitHub,
  "dots-three": dotsThree,
  "fit-screen": fitScreen,
  info,
  markdown,
  lock,
  minus,
  monitor,
  moon,
  plus,
  react: React,
  refresh,
  search,
  share,
  shield,
  "panel-left": panelLeft,
  "panel-right": panelRight,
  solid: Solid,
  spinner: circleNotch,
  sun,
  volume,
  "volume-off": volumeOff,
  svelte: Svelte,
  terminal,
  user,
  vue: Vue,
  warning,
  "zoom-in": zoomIn,
  "zoom-out": zoomOut,
} as const;

/** Every name you can pass to <Icon name>. */
export type IconName = keyof typeof icons;
