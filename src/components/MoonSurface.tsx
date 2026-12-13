import MoonSurfaceTop from "../assets/Moon Props/moon-surface-top.svg";

export function MoonSurface() {
  return (
    <img
      src={MoonSurfaceTop}
      alt=""
      aria-hidden="true"
      width={1280}
      height={263}
      draggable={false}
      className="pointer-events-none -mb-px block h-auto w-full select-none"
    />
  );
}
