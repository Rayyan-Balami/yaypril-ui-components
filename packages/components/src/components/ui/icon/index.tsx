import ArrowLeft from "iconaut-react/arrow-left";
import ArrowRight from "iconaut-react/arrow-right";
import Bell from "iconaut-react/bell";
import Bold from "iconaut-react/bold";
import Box from "iconaut-react/box";
import Calendar from "iconaut-react/calendar";
import Check from "iconaut-react/check";
import ChevronsLeft from "iconaut-react/chevron-double-left";
import ChevronsRight from "iconaut-react/chevron-double-right";
import ChevronDown from "iconaut-react/chevron-down";
import ChevronLeft from "iconaut-react/chevron-left";
import ChevronRight from "iconaut-react/chevron-right";
import ChevronUp from "iconaut-react/chevron-up";
import ChevronsUpDown from "iconaut-react/chevrons-up-down";
import Dot from "iconaut-react/circle-solid";
import Claude from "iconaut-react/claude";
import Close from "iconaut-react/close";
import Copy from "iconaut-react/copy";
import Monitor from "iconaut-react/desktop";
import Download from "iconaut-react/download";
import Eye from "iconaut-react/eye";
import EyeOff from "iconaut-react/eye-off";
import File from "iconaut-react/file";
import FileText from "iconaut-react/file-text";
import Github from "iconaut-react/github-solid";
import Info from "iconaut-react/info-circle";
import Italic from "iconaut-react/italic";
import Spinner from "iconaut-react/loader";
import Lock from "iconaut-react/lock";
import Markdown from "iconaut-react/markdown";
import FitScreen from "iconaut-react/maximize";
import Minus from "iconaut-react/minus";
import Moon from "iconaut-react/moon";
import DotsThree from "iconaut-react/more-horizontal";
import ArrowsHorizontal from "iconaut-react/move-horizontal";
import Chatgpt from "iconaut-react/openai";
import Plus from "iconaut-react/plus";
import Refresh from "iconaut-react/refresh";
import Search from "iconaut-react/search";
import Share from "iconaut-react/share";
import Shield from "iconaut-react/shield";
import PanelLeft from "iconaut-react/sidebar";
import PanelRight from "iconaut-react/sidebar-right";
import Terminal from "iconaut-react/square-terminal";
import Sun from "iconaut-react/sun";
import Trash from "iconaut-react/trash-can";
import Warning from "iconaut-react/triangle-alert";
import type { IconComponent } from "iconaut-react/types";
import Underline from "iconaut-react/underline";
import User from "iconaut-react/user";
import Volume from "iconaut-react/volume";
import VolumeOff from "iconaut-react/volume-mute";
import TextWrap from "iconaut-react/wrap-text";
import ZoomIn from "iconaut-react/zoom-in";
import ZoomOut from "iconaut-react/zoom-out";
import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";

/** Iconaut has no smiling face, so this one is drawn in its style. */
function Emoji({ size, ...props }: ComponentProps<"svg"> & { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.875"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="9.72" />
      <path d="M9 8.9v.9M15 8.9v.9M7.8 14.2Q12 18.6 16.2 14.2" />
    </svg>
  );
}

/**
 * Friendly name to drawing. The only place that knows the icon library (Iconaut, iconaut.design): add an icon, or swap
 * one, here. It can also be a component of your own, like Emoji.
 */
const icons = {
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
} satisfies Record<string, IconComponent | typeof Emoji>;

/** Every name you can pass to `<Icon name>`. */
type IconName = keyof typeof icons;

type IconProps = Omit<
  ComponentProps<"svg">,
  "children" | "ref" | "width" | "height" | "strokeWidth"
> & {
  /** Which icon to draw. */
  name: IconName;
  /** What a screen reader says. Leave it out for decorative icons, which are hidden from screen readers. */
  "aria-label"?: string;
};

/** An icon by name. Its size and colour come from classes. */
function Icon({ name, className, ...props }: IconProps) {
  const Drawing = icons[name];
  const label = props["aria-label"];
  return (
    <Drawing
      {...props}
      size={16}
      role={label ? "img" : undefined}
      aria-hidden={label ? undefined : true}
      // A size of your own replaces this one, and so does what holds the icon. It looks for "size-", so it is not size-4.
      className={cn("h-4 w-4 shrink-0", className)}
    />
  );
}

export { Icon, type IconName, icons };
