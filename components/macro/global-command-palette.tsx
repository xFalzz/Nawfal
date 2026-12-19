"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Command,
  Search,
  Layers,
  Sliders,
  LayoutGrid,
  BookOpen,
  Users,
  Bot,
  Home,
  Sun,
  Moon,
  CornerDownLeft,
  User,
  FolderGit2,
  Award,
  Camera,
  Code2,
  Calendar,
} from "lucide-react";
import { openCalMeeting } from "@/lib/cal";

interface NavItem {
  label: string;
  path?: string;
  action?: () => void;
  icon: React.ReactNode;
  category: string;
  description?: string;
}

export function GlobalCommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const listRef = useRef<HTMLDivElement>(null);

  const navItems: NavItem[] = [
    {
      label: "Book a 20-min Meeting",
      action: () => {
        setIsOpen(false);
        window.setTimeout(() => openCalMeeting(), 50);
      },
      icon: <Calendar className="h-4 w-4" />,
      category: "Meeting",
      description: "Schedule a call via Cal.com",
    },
    { label: "Home", path: "/", icon: <Home className="h-4 w-4" />, category: "Navigation", description: "Portfolio overview" },
    { label: "About", path: "/about", icon: <User className="h-4 w-4" />, category: "Profile", description: "Biography, career & education" },
    { label: "Projects", path: "/projects", icon: <FolderGit2 className="h-4 w-4" />, category: "Work", description: "Kelir, Verdara, Hijara, KURA & archive" },
    { label: "Case Study: Kelir", path: "/projects/kelir", icon: <FolderGit2 className="h-4 w-4" />, category: "Case Study", description: "3D WebGL cultural heritage & AI" },
    { label: "Case Study: Verdara", path: "/projects/verdara", icon: <FolderGit2 className="h-4 w-4" />, category: "Case Study", description: "Meta Global AI Hackathon 3D eco-town" },
    { label: "Case Study: Nawfal UI Kit", path: "/projects/nawfal-ui", icon: <Layers className="h-4 w-4" />, category: "Case Study", description: "56 source-owned components & CLI" },
    { label: "Certificates", path: "/certificate", icon: <Award className="h-4 w-4" />, category: "Credentials", description: "58 verified certificates & awards" },
    { label: "Photography", path: "/photography", icon: <Camera className="h-4 w-4" />, category: "Gallery", description: "Portrait street & visual studies" },
    { label: "UI Kit Components", path: "/components?tab=components", icon: <Layers className="h-4 w-4" />, category: "UI Kit", description: "56 monochrome React primitives" },
    { label: "Documentation", path: "/components?tab=documents", icon: <BookOpen className="h-4 w-4" />, category: "Docs", description: "CLI & installation guide" },
    { label: "Design Studio", path: "/components?tab=tools", icon: <Sliders className="h-4 w-4" />, category: "UI Kit", description: "Interactive geometry workbench" },
    { label: "Templates", path: "/components?tab=templates", icon: <LayoutGrid className="h-4 w-4" />, category: "UI Kit", description: "Production section layouts" },
    { label: "Playground", path: "/components?tab=playground", icon: <Code2 className="h-4 w-4" />, category: "Playground", description: "Live component sandbox" },
    { label: "Learn & FAQ", path: "/components?tab=learn", icon: <BookOpen className="h-4 w-4" />, category: "Docs", description: "Guides & common questions" },
    { label: "Community", path: "/components?tab=community", icon: <Users className="h-4 w-4" />, category: "Community", description: "Showcase & contributions" },
    { label: "AI Assistant & Chat", path: "/chat", icon: <Bot className="h-4 w-4" />, category: "AI", description: "Realtime room & portfolio AI" },
  ];

  const filteredItems = navItems.filter(
    (item) =>
      !query ||
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()) ||
      (item.description &&
        item.description.toLowerCase().includes(query.toLowerCase()))
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && key === "m") {
        e.preventDefault();
        const currentMode = resolvedTheme || theme;
        setTheme(currentMode === "dark" ? "light" : "dark");
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [theme, resolvedTheme, setTheme]);

  const handleSelectItem = (item: NavItem) => {
    if (item.action) {
      item.action();
      return;
    }
    if (item.path) {
      setIsOpen(false);
      setQuery("");
      router.push(item.path);
    }
  };

  const handleToggleTheme = () => {
    const currentMode = resolvedTheme || theme;
    setTheme(currentMode === "dark" ? "light" : "dark");
    setIsOpen(false);
  };

  const handleModalKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(
        (prev) =>
          (prev - 1 + filteredItems.length + 1) % (filteredItems.length + 1)
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndex === 0) {
        handleToggleTheme();
      } else {
        const item = filteredItems[selectedIndex - 1];
        if (item) handleSelectItem(item);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
    >
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-background/80 backdrop-blur-sm"
      />

      <div
        onKeyDown={handleModalKeyDown}
        className="relative w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card font-sans text-xs text-foreground shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-muted-foreground"
          />
          <input
            type="search"
            aria-label="Search pages and commands"
            autoFocus
            placeholder="Jump to route, meeting, or command..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none sm:text-sm"
          />
          <kbd className="shrink-0 rounded border border-border bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div
          ref={listRef}
          className="flex max-h-[380px] flex-col gap-1 overflow-y-auto p-2"
        >
          <button
            type="button"
            onClick={handleToggleTheme}
            onMouseEnter={() => setSelectedIndex(0)}
            className={`flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors ${
              selectedIndex === 0
                ? "bg-muted text-foreground"
                : "hover:bg-muted/60"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-foreground">
                {resolvedTheme === "dark" ? (
                  <Sun aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Moon aria-hidden="true" className="h-4 w-4" />
                )}
              </div>
              <div>
                <span className="block font-display text-xs font-semibold text-foreground">
                  Switch to{" "}
                  {resolvedTheme === "dark" ? "Light Mode" : "Dark Mode"}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  Toggle color theme
                </span>
              </div>
            </div>
            <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              ⌘M
            </kbd>
          </button>

          <div className="my-1 border-t border-border" />

          {filteredItems.map((item, idx) => {
            const itemIndex = idx + 1;
            const isSelected = selectedIndex === itemIndex;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSelectItem(item)}
                onMouseEnter={() => setSelectedIndex(itemIndex)}
                className={`flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors ${
                  isSelected
                    ? "bg-muted text-foreground"
                    : "hover:bg-muted/60"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-foreground">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <span className="block truncate font-display text-xs font-semibold text-foreground">
                      {item.label}
                    </span>
                    {item.description && (
                      <span className="block truncate text-[11px] text-muted-foreground">
                        {item.description}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2 pl-2">
                  <span className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {item.category}
                  </span>
                  <CornerDownLeft
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 ${
                      isSelected ? "text-foreground opacity-100" : "opacity-25"
                    }`}
                  />
                </div>
              </button>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="py-8 text-center font-mono text-xs text-muted-foreground">
              No commands found matching &ldquo;{query}&rdquo;
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-background px-4 py-2.5 font-mono text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Command aria-hidden="true" className="h-3 w-3" />
            <span>↑ ↓ navigate · ↵ select · ESC close</span>
          </span>
          <span className="text-foreground">nawfal.site</span>
        </div>
      </div>
    </div>
  );
}
