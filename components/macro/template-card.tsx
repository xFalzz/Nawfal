import { ArrowUpRight, Code2, Lock } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

export interface TemplateCardProps {
  name: string;
  url: string;
  image: StaticImageData | string;
  type: string;
  stack: string[];
  price: string;
  category: string;
  caseStudySlug?: string;
  repoUrl?: string;
  featured?: boolean;
}

const TemplateCard = ({
  name,
  url,
  image,
  type,
  stack,
  price,
  category,
  caseStudySlug,
  repoUrl,
  featured = false,
}: TemplateCardProps) => {
  const isStaticImage = typeof image === "object" && image !== null && "src" in image;
  const primaryHref = caseStudySlug ? `/projects/${caseStudySlug}` : url || "#";
  const primaryExternal = !caseStudySlug && Boolean(url && url !== "#");

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/30">
      {/* Crisp Media Frame (no blur on hover, sharp preview) */}
      {primaryExternal ? (
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${name}`}
          className={`relative block w-full overflow-hidden border-b border-border bg-muted ${
            featured ? "aspect-[16/10]" : "aspect-[16/10]"
          }`}
        >
          {isStaticImage ? (
            <Image
              src={image as StaticImageData}
              alt={name}
              placeholder="blur"
              sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <Image
              src={image as string}
              alt={name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}
        </a>
      ) : (
        <Link
          href={primaryHref}
          aria-label={`Read ${name} case study`}
          className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted"
        >
          {isStaticImage ? (
            <Image
              src={image as StaticImageData}
              alt={name}
              placeholder="blur"
              sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <Image
              src={image as string}
              alt={name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}
        </Link>
      )}

      {/* Permanent, Touch-Friendly Metadata & Actions */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
            <span className="truncate">{category}</span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded border border-border bg-background px-2 py-0.5 text-[10px] text-foreground">
              {price === "Locked" && <Lock aria-hidden="true" className="h-2.5 w-2.5" />}
              {price}
            </span>
          </div>

          <h2
            className={`${
              featured ? "font-serif text-3xl font-normal leading-tight" : "text-lg font-semibold leading-snug"
            } text-foreground`}
          >
            {name}
          </h2>

          <p className="text-xs leading-relaxed text-muted-foreground">
            {type}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {stack.map((item) => (
              <span
                key={item}
                className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
            {caseStudySlug && (
              <Link
                href={`/projects/${caseStudySlug}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Case Study</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            )}
            {url && url !== "#" && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  caseStudySlug
                    ? "border border-border bg-background text-foreground hover:bg-muted"
                    : "bg-primary text-primary-foreground hover:opacity-90"
                }`}
              >
                <span>{url.includes("github.com") ? "View Repository" : "Live Demo"}</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default TemplateCard;
