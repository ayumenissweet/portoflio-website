interface MoonSurfaceProps {
  bottom?: boolean;
}

const SVG_PROPS = {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  "aria-hidden": true,
  focusable: false,
  className: "pointer-events-none -mb-px block h-auto w-full select-none",
} as const;

function Top() {
  return (
    <svg {...SVG_PROPS} width={1280} height={263} viewBox="0 0 1280 263">
      <path
        d="M0 95.5C426.667 -31.1667 853.333 -31.1667 1280 95.5V262.5H0V95.5Z"
        fill="var(--color-card)"
      />
      <path
        opacity="0.38"
        d="M0 95.5C426.667 -31.1667 853.333 -31.1667 1280 95.5"
        stroke="var(--color-muted)"
      />
      <path
        opacity="0.2"
        d="M124 128.5C209.333 99.8333 296.667 84.5 386 82.5"
        strokeLinecap="round"
        stroke="var(--color-muted)"
      />
      <path
        opacity="0.16"
        d="M456 45.4999C550 32.8333 639 31.1666 723 40.4999"
        strokeLinecap="round"
        stroke="var(--color-muted)"
      />
      <path
        opacity="0.2"
        d="M902 97.5C989.333 102.833 1068.33 119.167 1139 146.5"
        strokeLinecap="round"
        stroke="var(--color-muted)"
      />
      <path
        opacity="0.14"
        d="M383 201.5C499 184.167 615 181.833 731 194.5"
        strokeLinecap="round"
        stroke="var(--color-muted)"
      />
      <path
        opacity="0.3"
        d="M331 155.5C331 158.814 320.255 161.5 307 161.5C293.745 161.5 283 158.814 283 155.5C283 152.186 293.745 149.5 307 149.5C320.255 149.5 331 152.186 331 155.5Z"
        stroke="var(--color-muted)"
      />
      <path
        opacity="0.27"
        d="M894 132.5C894 134.985 886.389 137 877 137C867.611 137 860 134.985 860 132.5C860 130.015 867.611 128 877 128C886.389 128 894 130.015 894 132.5Z"
        stroke="var(--color-muted)"
      />
      <path
        opacity="0.35"
        d="M185 179.8C185.718 179.8 186.3 179.218 186.3 178.5C186.3 177.782 185.718 177.2 185 177.2C184.282 177.2 183.7 177.782 183.7 178.5C183.7 179.218 184.282 179.8 185 179.8Z"
        fill="var(--color-muted)"
      />
      <path
        opacity="0.3"
        d="M542 101.7C542.663 101.7 543.2 101.163 543.2 100.5C543.2 99.8371 542.663 99.2998 542 99.2998C541.337 99.2998 540.8 99.8371 540.8 100.5C540.8 101.163 541.337 101.7 542 101.7Z"
        fill="var(--color-muted)"
      />
      <path
        opacity="0.3"
        d="M776 168.9C776.773 168.9 777.4 168.273 777.4 167.5C777.4 166.727 776.773 166.1 776 166.1C775.227 166.1 774.6 166.727 774.6 167.5C774.6 168.273 775.227 168.9 776 168.9Z"
        fill="var(--color-muted)"
      />
      <path
        opacity="0.3"
        d="M1077 196.7C1077.66 196.7 1078.2 196.163 1078.2 195.5C1078.2 194.837 1077.66 194.3 1077 194.3C1076.34 194.3 1075.8 194.837 1075.8 195.5C1075.8 196.163 1076.34 196.7 1077 196.7Z"
        fill="var(--color-muted)"
      />
    </svg>
  );
}

function Bottom() {
  return (
    <svg {...SVG_PROPS} width={1280} height={262} viewBox="0 0 1280 262">
      <g clipPath="url(#moon-bottom-clip)">
        <path
          d="M0 -12H1280V50C1091.98 180.228 868.713 250 640 250C411.287 250 188.017 180.228 0 50V-12Z"
          fill="var(--color-card)"
          stroke="var(--color-border)"
        />
        <ellipse opacity="0.094" cx="235" cy="112" rx="37" ry="11" fill="var(--color-foreground)" />
        <ellipse
          opacity="0.83"
          cx="234.852"
          cy="111.12"
          rx="33.3"
          ry="8.14"
          fill="var(--color-background)"
        />
        <ellipse
          opacity="0.094"
          cx="755.5"
          cy="167.5"
          rx="53.5"
          ry="14.5"
          fill="var(--color-foreground)"
        />
        <ellipse
          opacity="0.83"
          cx="755.286"
          cy="166.34"
          rx="48.15"
          ry="10.73"
          fill="var(--color-background)"
        />
        <ellipse opacity="0.094" cx="1069" cy="104" rx="27" ry="8" fill="var(--color-foreground)" />
        <ellipse
          opacity="0.83"
          cx="1068.89"
          cy="103.36"
          rx="24.3"
          ry="5.92"
          fill="var(--color-background)"
        />
      </g>
      <defs>
        <clipPath id="moon-bottom-clip">
          <rect width="1280" height="262" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function MoonSurface({ bottom = false }: MoonSurfaceProps) {
  return bottom ? <Bottom /> : <Top />;
}
