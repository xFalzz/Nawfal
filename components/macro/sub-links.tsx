import Link from "next/link";

import {
  FileText,
  Layers,
  Code2,
  MessageSquare,
} from "lucide-react";

const SubLinks = () => {
  return (
    <div className="anim mt-4 grid h-fit w-full grid-cols-2 items-center border-y md:mt-8 md:grid-cols-4 lg:mt-12">
      <Link
        href="https://github.com/xFalzz"
        target="_blank"
        rel="noopener noreferrer"
        className="anim group col-span-1 flex min-h-[48px] w-full items-center justify-center gap-x-2 px-4 py-3.5 font-medium transition-colors duration-200 hover:bg-muted"
      >
        <Code2
          size={14}
          aria-hidden="true"
          className="text-muted-foreground transition-colors group-hover:text-foreground"
        />
        <span className="text-center text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
          GitHub
        </span>
      </Link>
      <Link
        href="https://drive.google.com/file/d/1EPzMt7K0beqd4LdEFN91OCAyxHGEUOje/view?usp=drive_link"
        target="_blank"
        rel="noopener noreferrer"
        className="anim group col-span-1 flex min-h-[48px] w-full items-center justify-center gap-x-2 border-l px-4 py-3.5 font-medium transition-colors duration-200 hover:bg-muted"
      >
        <FileText
          size={14}
          aria-hidden="true"
          className="text-muted-foreground transition-colors group-hover:text-foreground"
        />
        <span className="text-center text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
          Resume
        </span>
      </Link>
      <Link
        href="/chat"
        className="anim group col-span-1 flex min-h-[48px] w-full items-center justify-center gap-x-2 border-t px-4 py-3.5 font-medium transition-colors duration-200 hover:bg-muted md:border-l md:border-t-0"
      >
        <MessageSquare
          size={14}
          aria-hidden="true"
          className="text-muted-foreground transition-colors group-hover:text-foreground"
        />
        <span className="text-center text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
          AI Chat
        </span>
      </Link>
      <Link
        href="/components"
        className="anim group col-span-1 flex min-h-[48px] w-full items-center justify-center gap-x-2 border-l border-t px-4 py-3.5 font-medium transition-colors duration-200 hover:bg-muted md:border-t-0"
      >
        <Layers
          size={14}
          aria-hidden="true"
          className="text-muted-foreground transition-colors group-hover:text-foreground"
        />
        <span className="text-center text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
          UI Kit
        </span>
      </Link>
    </div>
  );
};
export default SubLinks;
