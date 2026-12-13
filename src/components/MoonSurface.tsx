import MoonSurfaceTop from "../assets/Moon Props/moon-surface-top.svg";
import MoonSurfaceBottom from "../assets/Moon Props/moon-surface-bottom.svg";

interface MoonSurfaceProps {
  bottom?: boolean;
}

export function MoonSurface({ bottom = false }: MoonSurfaceProps) {
  return (
    <img
      src={bottom ? MoonSurfaceBottom : MoonSurfaceTop}
      alt=""
      aria-hidden="true"
      width={1280}
      height={263}
      draggable={false}
      className="pointer-events-none -mb-px block h-auto w-full select-none"
    />
  );
}
