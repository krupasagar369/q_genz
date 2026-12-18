import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { cva } from "class-variance-authority";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export const buttonVariants = cva("inline-flex items-center justify-center rounded-md font-semibold transition-colors", { variants: { tone: { primary: "bg-navy text-white hover:bg-royal", outline: "border border-navy text-navy hover:bg-cloud" } }, defaultVariants: { tone: "primary" } });
