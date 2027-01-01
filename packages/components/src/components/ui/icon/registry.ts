import ArrowLeft from "iconaut-astro/arrow-left";
import ArrowRight from "iconaut-astro/arrow-right";
import Bell from "iconaut-astro/bell";
import Bold from "iconaut-astro/bold";
import Box from "iconaut-astro/box";
import Calendar from "iconaut-astro/calendar";
import Check from "iconaut-astro/check";
import ChevronsLeft from "iconaut-astro/chevron-double-left";
import ChevronsRight from "iconaut-astro/chevron-double-right";
import ChevronDown from "iconaut-astro/chevron-down";
import ChevronLeft from "iconaut-astro/chevron-left";
import ChevronRight from "iconaut-astro/chevron-right";
import ChevronUp from "iconaut-astro/chevron-up";
import ChevronsUpDown from "iconaut-astro/chevrons-up-down";
import Dot from "iconaut-astro/circle-solid";
import Claude from "iconaut-astro/claude";
import Close from "iconaut-astro/close";
import Copy from "iconaut-astro/copy";
import Monitor from "iconaut-astro/desktop";
import Download from "iconaut-astro/download";
import Eye from "iconaut-astro/eye";
import EyeOff from "iconaut-astro/eye-off";
import File from "iconaut-astro/file";
import FileText from "iconaut-astro/file-text";
import Github from "iconaut-astro/github-solid";
import Info from "iconaut-astro/info-circle";
import Italic from "iconaut-astro/italic";
import Spinner from "iconaut-astro/loader";
import Lock from "iconaut-astro/lock";
import Markdown from "iconaut-astro/markdown";
import FitScreen from "iconaut-astro/maximize";
import Minus from "iconaut-astro/minus";
import Moon from "iconaut-astro/moon";
import DotsThree from "iconaut-astro/more-horizontal";
import ArrowsHorizontal from "iconaut-astro/move-horizontal";
import Chatgpt from "iconaut-astro/openai";
import Plus from "iconaut-astro/plus";
import Refresh from "iconaut-astro/refresh";
import Search from "iconaut-astro/search";
import Share from "iconaut-astro/share";
import Shield from "iconaut-astro/shield";
import PanelLeft from "iconaut-astro/sidebar";
import PanelRight from "iconaut-astro/sidebar-right";
import Terminal from "iconaut-astro/square-terminal";
import Sun from "iconaut-astro/sun";
import Trash from "iconaut-astro/trash-can";
import Warning from "iconaut-astro/triangle-alert";
import Underline from "iconaut-astro/underline";
import User from "iconaut-astro/user";
import Volume from "iconaut-astro/volume";
import VolumeOff from "iconaut-astro/volume-mute";
import TextWrap from "iconaut-astro/wrap-text";
import ZoomIn from "iconaut-astro/zoom-in";
import ZoomOut from "iconaut-astro/zoom-out";
import Emoji from "./svg/Emoji.astro";

/**
 * Friendly name to drawing. The only place that knows the icon library (Iconaut, iconaut.design): add an icon, or swap
 * one, here. An SVG of your own is a component in svg/.
 */
export const icons = {
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  "arrows-horizontal": ArrowsHorizontal,
  bell: Bell,
  bold: Bold,
  box: Box,
  calendar: Calendar,
  chatgpt: Chatgpt,
  check: Check,
  "chevron-down": ChevronDown,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  "chevron-up": ChevronUp,
  "chevrons-left": ChevronsLeft,
  "chevrons-right": ChevronsRight,
  "chevrons-up-down": ChevronsUpDown,
  claude: Claude,
  close: Close,
  copy: Copy,
  dot: Dot,
  "dots-three": DotsThree,
  download: Download,
  emoji: Emoji,
  eye: Eye,
  "eye-off": EyeOff,
  file: File,
  "file-text": FileText,
  "fit-screen": FitScreen,
  github: Github,
  info: Info,
  italic: Italic,
  lock: Lock,
  markdown: Markdown,
  minus: Minus,
  monitor: Monitor,
  moon: Moon,
  "panel-left": PanelLeft,
  "panel-right": PanelRight,
  plus: Plus,
  refresh: Refresh,
  search: Search,
  share: Share,
  shield: Shield,
  spinner: Spinner,
  sun: Sun,
  terminal: Terminal,
  "text-wrap": TextWrap,
  trash: Trash,
  underline: Underline,
  user: User,
  volume: Volume,
  "volume-off": VolumeOff,
  warning: Warning,
  "zoom-in": ZoomIn,
  "zoom-out": ZoomOut,
} as const;

/** Every name you can pass to <Icon name>. */
export type IconName = keyof typeof icons;
