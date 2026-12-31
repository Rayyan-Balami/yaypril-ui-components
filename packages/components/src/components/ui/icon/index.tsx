import {
  type RemixiconComponentType,
  RiAddLine,
  RiAlertLine,
  RiArrowDownSFill,
  RiArrowLeftLine,
  RiArrowLeftSFill,
  RiArrowLeftSLine,
  RiArrowRightLine,
  RiArrowRightSFill,
  RiArrowRightSLine,
  RiArrowUpSFill,
  RiBox3Line,
  RiCalendarLine,
  RiCheckLine,
  RiCircleFill,
  RiClaudeLine,
  RiCloseLine,
  RiComputerLine,
  RiEmotionLine,
  RiExpandHorizontalSLine,
  RiExpandUpDownLine,
  RiEyeLine,
  RiEyeOffLine,
  RiFileCopyLine,
  RiFileLine,
  RiFileTextLine,
  RiFullscreenLine,
  RiGithubFill,
  RiInformationLine,
  RiLayoutLeft2Line,
  RiLayoutRight2Line,
  RiLoader4Line,
  RiLockLine,
  RiMarkdownLine,
  RiMoonLine,
  RiMoreLine,
  RiNotification3Line,
  RiOpenaiLine,
  RiRefreshLine,
  RiSearchLine,
  RiShare2Line,
  RiShieldLine,
  RiSubtractLine,
  RiSunLine,
  RiTerminalBoxLine,
  RiUserLine,
  RiVolumeMuteLine,
  RiVolumeUpLine,
  RiZoomInLine,
  RiZoomOutLine,
} from "@remixicon/react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/ui/utils";

/** Friendly name to drawing. The only place that knows the icon library: add an icon, or swap one, here. */
const icons = {
  "arrow-left": RiArrowLeftLine,
  "arrow-right": RiArrowRightLine,
  "arrows-horizontal": RiExpandHorizontalSLine,
  bell: RiNotification3Line,
  box: RiBox3Line,
  calendar: RiCalendarLine,
  "caret-down": RiArrowDownSFill,
  "caret-left": RiArrowLeftSFill,
  "caret-right": RiArrowRightSFill,
  "caret-up": RiArrowUpSFill,
  chatgpt: RiOpenaiLine,
  check: RiCheckLine,
  "chevron-left": RiArrowLeftSLine,
  "chevron-right": RiArrowRightSLine,
  "chevrons-up-down": RiExpandUpDownLine,
  claude: RiClaudeLine,
  close: RiCloseLine,
  copy: RiFileCopyLine,
  dot: RiCircleFill,
  "dots-three": RiMoreLine,
  emoji: RiEmotionLine,
  eye: RiEyeLine,
  "eye-off": RiEyeOffLine,
  file: RiFileLine,
  "file-text": RiFileTextLine,
  "fit-screen": RiFullscreenLine,
  github: RiGithubFill,
  info: RiInformationLine,
  lock: RiLockLine,
  markdown: RiMarkdownLine,
  minus: RiSubtractLine,
  monitor: RiComputerLine,
  moon: RiMoonLine,
  "panel-left": RiLayoutLeft2Line,
  "panel-right": RiLayoutRight2Line,
  plus: RiAddLine,
  refresh: RiRefreshLine,
  search: RiSearchLine,
  share: RiShare2Line,
  shield: RiShieldLine,
  spinner: RiLoader4Line,
  sun: RiSunLine,
  terminal: RiTerminalBoxLine,
  user: RiUserLine,
  volume: RiVolumeUpLine,
  "volume-off": RiVolumeMuteLine,
  warning: RiAlertLine,
  "zoom-in": RiZoomInLine,
  "zoom-out": RiZoomOutLine,
} satisfies Record<string, RemixiconComponentType>;

/** Every name you can pass to `<Icon name>`. */
type IconName = keyof typeof icons;

type IconProps = Omit<ComponentProps<"svg">, "children" | "ref"> & {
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
      role={label ? "img" : undefined}
      aria-hidden={label ? undefined : true}
      className={cn("size-4 shrink-0", className)}
    />
  );
}

export { Icon, type IconName, icons };
