"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Cloud, Code2, Layers, Cpu, Briefcase } from "lucide-react";
import TemplateCard, { TemplateCardProps } from "@/components/macro/template-card";
import { ScrollRevealGroup, Tilt3DSurface } from "@/components/motion/kinetic-scroll";

export type ProjectItem = TemplateCardProps;

interface ProjectShowcaseProps {
  projects: ProjectItem[];
}

const CATEGORIES = [
  { id: "All", label: "All Projects", icon: Layers },
  { id: "AI & 3D Graphics", label: "3D & Spatial AI", icon: Cpu },
  { id: "AI & Cloud", label: "AI & Cloud", icon: Cloud },
  { id: "Web Application", label: "Web Apps", icon: Code2 },
  { id: "Client Project", label: "Client Work", icon: Briefcase },
];

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" ||
        project.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
        (activeCategory === "AI & 3D Graphics" &&
          (project.category.includes("3D") ||
            project.category.includes("Automation")));

      const matchesSearch =
        searchQuery === "" ||
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.stack.some((s) =>
          s.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesCategory && matchesSearch;
    });
  }, [projects, activeCategory, searchQuery]);

  const showEditorialSplit =
    activeCategory === "All" && searchQuery.trim() === "";
  const featuredProjects = showEditorialSplit
    ? filteredProjects.filter((p) => p.featured)
    : [];
  const regularProjects = showEditorialSplit
    ? filteredProjects.filter((p) => !p.featured)
    : filteredProjects;

  return (
    <div className="flex w-full flex-col gap-y-10">
      {/* Filter & Search Bar Controls */}
      <div className="pad-x flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-border bg-card p-1"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`kinetic-press relative flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  isActive
                    ? "bg-primary font-semibold text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search
              aria-hidden="true"
              className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              aria-label="Search projects by stack or title"
              placeholder="Filter stack, title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-h-[40px] w-full rounded-md border border-border bg-card py-2 pl-8 pr-3 font-mono text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <span className="shrink-0 rounded-md border border-border bg-card px-2.5 py-2 font-mono text-[11px] tabular-nums text-muted-foreground">
            {String(filteredProjects.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Featured Flagship Row */}
      {featuredProjects.length > 0 && (
        <div className="pad-x flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-xs text-muted-foreground">
            <span>Featured Flagship Works</span>
            <span>All Projects Include Case Studies</span>
          </div>
          <ScrollRevealGroup className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            {featuredProjects.map((project, idx) => (
              <div key={project.name} data-reveal-item className="h-full">
                <Tilt3DSurface className="h-full">
                  <TemplateCard
                    {...project}
                    featured
                    indexNumber={String(idx + 1).padStart(2, "0")}
                  />
                </Tilt3DSurface>
              </div>
            ))}
          </ScrollRevealGroup>
        </div>
      )}

      {/* Archive Projects Grid */}
      <div className="pad-x flex flex-col gap-5">
        {featuredProjects.length > 0 && (
          <div className="border-b border-border pb-3 font-mono text-xs text-muted-foreground">
            Complete Archive
          </div>
        )}
        <div className="grid min-h-[260px] grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {regularProjects.length > 0 ? (
              regularProjects.map((project, idx) => {
                const offset = showEditorialSplit ? featuredProjects.length : 0;
                return (
                  <motion.div
                    key={project.name}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="kinetic-view-card h-full"
                  >
                    <TemplateCard
                      {...project}
                      featured={false}
                      indexNumber={String(idx + 1 + offset).padStart(2, "0")}
                    />
                  </motion.div>
                );
              })
            ) : filteredProjects.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
                  <Search aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="font-sans text-sm font-semibold text-foreground">
                  No projects found
                </h3>
                <p className="mt-1 max-w-sm text-xs text-muted-foreground">
                  No projects matched &quot;{searchQuery || activeCategory}&quot;. Reset filters to view all projects.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="kinetic-press mt-4 min-h-[42px] rounded-md border border-border bg-background px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground hover:bg-muted"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
