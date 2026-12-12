import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge the design-system type scale so `text-mono-tag`
// is treated as a font size, not a colour that would cancel `text-white`.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl",
            "display-lg",
            "display-md",
            "heading-sm",
            "body",
            "body-sm",
            "mono-tag",
            "mono-button",
            "mono-nav",
            "mono-caption",
            "mono-code",
            "pixel-metric",
            "pixel-numeral",
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
