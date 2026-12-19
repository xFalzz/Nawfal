"use client";

import { useState, useEffect } from "react";
import { TbMail, TbCalendar, TbMoon } from "react-icons/tb";
import { useTheme } from "next-themes";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import DarkMode from "@/components/navbar/dark-mode";
import { openCalMeeting } from "@/lib/cal";
import { useToast } from "@/components/ui/use-toast";

const email = "nawfalirfan005@gmail.com";

export function Command() {
  const [open, setOpen] = useState(false);
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { toast } = useToast();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "f" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleBookMeeting = () => {
    setOpen(false);
    window.setTimeout(() => {
      openCalMeeting();
    }, 60);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(email);
    setOpen(false);
    toast({
      title: "Email copied",
      description: email,
    });
  };

  const handleToggleTheme = () => {
    const current = resolvedTheme || theme;
    setTheme(current === "dark" ? "light" : "dark");
  };

  return (
    <>
      <button
        type="button"
        onClick={handleToggleTheme}
        title="Toggle Theme (⌘M)"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <span>Theme</span>
        <kbd className="inline-flex select-none items-center rounded border border-border bg-background px-1.5 py-0.5 text-[10px] text-muted-foreground">
          ⌘M
        </kbd>
      </button>
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Quick Actions (⌘F)"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <span>Actions</span>
        <kbd className="inline-flex select-none items-center rounded border border-border bg-background px-1.5 py-0.5 text-[10px] text-muted-foreground">
          ⌘F
        </kbd>
      </button>
      <button
        type="button"
        onClick={() => {
          window.dispatchEvent(
            new KeyboardEvent("keydown", {
              key: "k",
              metaKey: true,
              ctrlKey: true,
              bubbles: true,
            })
          );
        }}
        title="Open Command Palette (⌘K)"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <span>Navigate</span>
        <kbd className="inline-flex select-none items-center rounded border border-border bg-background px-1.5 py-0.5 text-[10px] text-muted-foreground">
          ⌘K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList className="px-0 py-1">
          <CommandEmpty className="flex flex-col items-center justify-center px-4 py-8">
            <p className="text-center text-sm text-muted-foreground">
              No results found.
            </p>
          </CommandEmpty>
          <CommandGroup heading="Quick Actions">
            <CommandItem
              onSelect={handleBookMeeting}
              className="group cursor-pointer gap-3 px-4 py-2.5"
            >
              <TbCalendar className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
              <span className="font-medium text-foreground">
                Book a 20-min meeting (Cal.com)
              </span>
            </CommandItem>
            <CommandItem
              onSelect={handleCopy}
              className="group cursor-pointer gap-3 px-4 py-2.5"
            >
              <TbMail className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
              <span className="font-medium text-foreground">
                Copy email ({email})
              </span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator className="my-1" />
          <CommandGroup heading="Preferences">
            <CommandItem
              onSelect={handleToggleTheme}
              className="group cursor-pointer gap-3 px-4 py-2.5"
            >
              <TbMoon className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium text-foreground">Toggle theme</span>
              <span className="ml-auto">
                <DarkMode />
              </span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
