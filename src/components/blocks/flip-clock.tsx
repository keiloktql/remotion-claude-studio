/**
 * Remotion-adapted FlipClock.
 * - Accepts explicit hours/minutes/seconds props so Remotion controls the display.
 * - Flip CSS animation classes rely on keyframes defined in index.css.
 * - "use client" removed (not needed in Remotion).
 */

import { cn } from "../../lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import {
  FC,
  HTMLAttributes,
  memo,
  ReactNode,
  useEffect,
  useState,
} from "react";

const flipUnitVariants = cva(
  "relative subpixel-antialiased rounded-md overflow-hidden rainbow-shimmer-outline [--rainbow-border:1.5px] [--rainbow-speed:3.8s]",
  {
    variants: {
      size: {
        sm: "w-10 min-w-10 h-14 text-3xl",
        md: "w-14 min-w-14 h-20 text-5xl",
        lg: "w-17 min-w-17 h-24 text-6xl",
        xl: "w-22 min-w-22 h-32 text-8xl",
      },
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        outline: "border border-input bg-background text-foreground",
        muted: "bg-muted text-muted-foreground",
        ocean: "bg-[#0F4C5C] text-[#EAFBFF]",
        cobalt: "bg-[#1E3A8A] text-[#EEF4FF]",
        mint: "bg-[#0F766E] text-[#ECFEFF]",
        amber: "bg-[#92400E] text-[#FFF7ED]",
        violet: "bg-[#5B21B6] text-[#F5F3FF]",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default",
    },
  },
);

interface FlipUnitProps
  extends
    HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof flipUnitVariants> {
  digit: number | string;
}

const commonCardStyle = cn(
  "absolute inset-x-0 overflow-hidden h-1/2 bg-inherit text-inherit",
);

const FlipUnit: FC<FlipUnitProps> = memo(function FlipUnit({
  digit,
  size,
  variant,
  className,
}: FlipUnitProps) {
  const [prevDigit, setPrevDigit] = useState(digit);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (digit !== prevDigit) {
      setFlipping(true);
      const timer = setTimeout(() => {
        setFlipping(false);
        setPrevDigit(digit);
      }, 550);
      return () => clearTimeout(timer);
    }
  }, [digit, prevDigit]);

  return (
    <div className={cn(flipUnitVariants({ size, variant }), className)}>
      <div className={cn(commonCardStyle, "rounded-t-lg top-0")}>
        <DigitSpan position="top">{digit}</DigitSpan>
      </div>
      <div className={cn(commonCardStyle, "rounded-b-lg translate-y-full")}>
        <DigitSpan position="bottom">{prevDigit}</DigitSpan>
      </div>
      <div
        className={cn(
          commonCardStyle,
          "z-20 origin-bottom rounded-t-lg",
          flipping && "animate-flip-top",
        )}
      >
        <DigitSpan position="top">{prevDigit}</DigitSpan>
      </div>
      <div
        className={cn(
          commonCardStyle,
          "z-10 origin-top rounded-b-lg translate-y-full",
          flipping && "animate-flip-bottom",
        )}
        style={{ transform: "rotateX(90deg)" }}
      >
        <DigitSpan position="bottom">{digit}</DigitSpan>
      </div>
      <div className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-background/50 z-30" />
    </div>
  );
});

interface DigitSpanProps {
  children: ReactNode;
  position?: "top" | "bottom";
}

function DigitSpan({ children, position }: DigitSpanProps) {
  return (
    <span
      className="absolute left-0 right-0 w-full flex items-center justify-center h-[200%]"
      style={{ top: position === "top" ? "0%" : "-100%" }}
    >
      {children}
    </span>
  );
}

const flipClockVariants = cva(
  "relative flex justify-center items-center font-mono font-medium",
  {
    variants: {
      size: {
        sm: "text-3xl space-x-1",
        md: "text-5xl space-x-2",
        lg: "text-6xl space-x-2",
        xl: "text-8xl space-x-3",
      },
      variant: {
        default: "",
        secondary: "",
        destructive: "",
        outline: "",
        muted: "",
        ocean: "text-[#0F4C5C]",
        cobalt: "text-[#1E3A8A]",
        mint: "text-[#0F766E]",
        amber: "text-[#92400E]",
        violet: "text-[#5B21B6]",
      },
    },
    defaultVariants: { size: "md", variant: "default" },
  },
);

type FlipClockSize = NonNullable<
  VariantProps<typeof flipClockVariants>["size"]
>;

const heightMap: Record<FlipClockSize, string> = {
  sm: "text-4xl",
  md: "text-5xl",
  lg: "text-6xl",
  xl: "text-8xl",
};

function ClockSeparator({ size }: { size?: FlipClockSize }) {
  return (
    <span
      className={cn(
        "text-center -translate-y-[8%]",
        size ? heightMap[size] : heightMap["md"],
      )}
    >
      :
    </span>
  );
}

interface FlipClockProps
  extends
    VariantProps<typeof flipClockVariants>,
    HTMLAttributes<HTMLDivElement> {
  /** Pass explicit time values from Remotion's useCurrentFrame */
  hours: number;
  minutes: number;
  seconds: number;
}

export default function FlipClock({
  hours,
  minutes,
  seconds,
  size,
  variant,
  className,
  ...props
}: FlipClockProps) {
  const hoursStr = String(hours).padStart(2, "0");
  const minutesStr = String(minutes).padStart(2, "0");
  const secondsStr = String(seconds).padStart(2, "0");

  return (
    <div
      className={cn(flipClockVariants({ size, variant }), className)}
      aria-live="polite"
      {...props}
    >
      <span className="sr-only absolute">
        {`${hours}:${minutes}:${seconds}`}
      </span>

      {hoursStr.split("").map((digit, i) => (
        <FlipUnit key={`h-${i}`} digit={digit} size={size} variant={variant} />
      ))}
      <ClockSeparator size={size!} />
      {minutesStr.split("").map((digit, i) => (
        <FlipUnit key={`m-${i}`} digit={digit} size={size} variant={variant} />
      ))}
      <ClockSeparator size={size!} />
      {secondsStr.split("").map((digit, i) => (
        <FlipUnit key={`s-${i}`} digit={digit} size={size} variant={variant} />
      ))}
    </div>
  );
}
