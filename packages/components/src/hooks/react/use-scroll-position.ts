import { useEffect, useState } from "react";
import { watchScroll } from "@/hooks/ui/use-scroll-position";

/** How far the page is scrolled. Both are 0 on the server and while the page hydrates. */
export function useScrollPosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const update = () => setPosition({ x: scrollX, y: scrollY });
    update();
    return watchScroll(update);
  }, []);
  return position;
}
