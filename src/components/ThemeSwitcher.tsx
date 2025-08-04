"use client";

import { cn, Switch } from "@heroui/react";
import { MoonStarIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeSwitcher() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Switch
      isSelected={theme === "light"}
      onValueChange={() => setTheme(theme === "light" ? "dark" : "light")}
      thumbIcon={({ isSelected, className }) =>
        isSelected ? (
          <SunIcon className={cn(className, "p-0.5 text-amber-400")} />
        ) : (
          <MoonStarIcon className={cn(className, "p-0.5 text-neutral-800")} />
        )
      }
    />
  );
}
