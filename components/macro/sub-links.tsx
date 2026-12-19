import Link from "next/link";
import { ArrowUpRight, Code2, FileText, Layers, MessageSquare } from "lucide-react";

const QUICK_LINKS = [
  {
    label: "GitHub",
    meta: "@xFalzz",
    href: "https://github.com/xFalzz",
    external: true,
    icon: Code2,
  },
  {
    label: "Resume",
    meta: "PDF",
    href: "https://drive.google.com/file/d/1EPzMt7K0beqd4LdEFN91OCAyxHGEUOje/view?usp=drive_link",
    external: true,
    icon: FileText,
  },
  {
    label: "AI Assistant",
    meta: "Chat",
    href: "/chat",
    external: false,
    icon: MessageSquare,
  },
  {
    label: "Nawfal UI Kit",
    meta: "56 Modules",
    href: "/components",
    external: false,
    icon: Layers,
  },
];

const SubLinks = () => {
  return (
    <div className="grid w-full grid-cols-2 border-b border-border/80 bg-card/50 md:grid-cols-4">
      {QUICK_LINKS.map((item, idx) => {
        const Icon = item.icon;
        const borderClasses = `${idx % 2 === 1 ? "border-l border-border/80" : ""} ${
          idx >= 2 ? "border-t border-border/80 md:border-l md:border-t-0" : ""
        }`;
        const content = (
          <>
            <div className="flex min-w-0 items-center gap-2.5">
              <Icon
                size={14}
                aria-hidden="true"
                className="shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
              />
              <span className="truncate font-display text-sm font-medium text-foreground">
                {item.label}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
                {item.meta}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
              />
            </div>
          </>
        );

        const baseClass = `kinetic-press group flex min-h-[52px] w-full items-center justify-between gap-2 px-5 py-3.5 transition-colors hover:bg-muted/70 ${borderClasses}`;

        if (item.external) {
          return (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={baseClass}
            >
              {content}
            </a>
          );
        }

        return (
          <Link key={item.label} href={item.href} className={baseClass}>
            {content}
          </Link>
        );
      })}
    </div>
  );
};

export default SubLinks;
