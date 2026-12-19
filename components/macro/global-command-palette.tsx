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
} from "lucide-react";

interface NavItem {
  label: string;
  path: string;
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
    { label: "Home Page", path: "/", icon: <Home className="h-4 w-4" />, category: "Navigation", description: "Kinetic portfolio showcase" },
    { label: "About Nawfal", path: "/about", icon: <User className="h-4 w-4" />, category: "Profile", description: "Biography, career timeline & education" },
    { label: "Featured Projects", path: "/projects", icon: <FolderGit2 className="h-4 w-4" />, category: "Work", description: "Kelir (3D Heritage AI), Verdara (Meta AI), Hijara, KURA" },
    { label: "Case Study: Kelir", path: "/projects/kelir", icon: <FolderGit2 className="h-4 w-4" />, category: "Case Study", description: "3D WebGL cultural heritage, MediaPipe hands & BM25 AI" },
    { label: "Case Study: Verdara", path: "/projects/verdara", icon: <FolderGit2 className="h-4 w-4" />, category: "Case Study", description: "Meta Global AI Hackathon 3D living eco-town & SAM 3.1" },
    { label: "Case Study: Nawfal UI Kit", path: "/projects/nawfal-ui", icon: <Layers className="h-4 w-4" />, category: "Case Study", description: "56 source-owned monochrome components & CLI architecture" },
    { label: "Certificates & Credentials", path: "/certificate", icon: <Award className="h-4 w-4" />, category: "Achievements", description: "58 Microsoft, Google, IBM SkillsBuild, AWS & RevoU certs" },
    { label: "Photography Gallery", path: "/photography", icon: <Camera className="h-4 w-4" />, category: "Gallery", description: "Horizontal scroll visual & street photography exhibition" },
    { label: "UI Kit Components", path: "/components?tab=components", icon: <Layers className="h-4 w-4" />, category: "UI Kit", description: "56 monochrome React primitives" },
    { label: "Enterprise Documentation", path: "/components?tab=documents", icon: <BookOpen className="h-4 w-4" />, category: "Docs", description: "CLI installation & component architecture" },
    { label: "Design Studio Workbench", path: "/components?tab=tools", icon: <Sliders className="h-4 w-4" />, category: "UI Kit", description: "Interactive component geometry inspector" },
    { label: "Page Templates & Layouts", path: "/components?tab=templates", icon: <LayoutGrid className="h-4 w-4" />, category: "UI Kit", description: "19 production-ready section blocks" },
    { label: "Interactive Playground", path: "/components?tab=playground", icon: <Code2 className="h-4 w-4" />, category: "Playground", description: "Live component playground sandbox" },
    { label: "Learn & FAQ Academy", path: "/components?tab=learn", icon: <BookOpen className="h-4 w-4" />, category: "Docs", description: "Academy guides & frequently asked questions" },
    { label: "Community Hub", path: "/components?tab=community", icon: <Users className="h-4 w-4" />, category: "Community", description: "Community showcase & contributions" },
    { label: "AI Assistant & Chat Room", path: "/chat", icon: <Bot className="h-4 w-4" />, category: "AI & Chat", description: "Real-time AI Chat & Community Room" },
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

  const handleNavigate = (path: string) => {
    setIsOpen(false);
    setQuery("");
    router.push(path);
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
        if (item) handleNavigate(item.path);
      }
    }
  };

  // Instant open/close with zero animation delay for keyboard-initiated navigation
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
            placeholder="Jump to route, case study, or command..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent font-mono text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none sm:text-sm"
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
                  Switch to {resolvedTheme === "dark" ? "Light Mode" : "Dark Mode"}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  Toggle monochrome surface palette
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
                key={item.path + item.label}
                type="button"
                onClick={() => handleNavigate(item.path)}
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
            <span>↑ ↓ navigate · ↵ open · ESC close</span>
          </span>
          <span className="uppercase tracking-wider text-foreground">
            NAWFAL.SITE // KINETIC
          </span>
        </div>
      </div>
    </div>
  );
}
