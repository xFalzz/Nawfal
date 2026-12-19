"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Cloud, Code2, Layers, Cpu, Briefcase } from "lucide-react";
import TemplateCard, { TemplateCardProps } from "@/components/macro/template-card";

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
          (project.category.includes("3D") || project.category.includes("Automation")));

      const matchesSearch =
        searchQuery === "" ||
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.stack.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [projects, activeCategory, searchQuery]);

  const showEditorialSplit = activeCategory === "All" && searchQuery.trim() === "";
  const featuredProjects = showEditorialSplit
    ? filteredProjects.filter((p) => p.featured)
    : [];
  const regularProjects = showEditorialSplit
    ? filteredProjects.filter((p) => !p.featured)
    : filteredProjects;

  return (
    <div className="flex w-full flex-col gap-y-8">
      {/* Filter & Search Bar Controls */}
      <div className="pad-x flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-border bg-card p-1.5"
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
                className={`relative flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryIndicator"
                    className="absolute inset-0 rounded-lg bg-primary"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
                  />
                )}
                <Icon aria-hidden="true" className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input & Counter */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search aria-hidden="true" className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="search"
              aria-label="Search projects by stack or title"
              placeholder="Search stack, title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-h-[40px] w-full rounded-lg border border-border bg-card pl-8 pr-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <span className="rounded-md border border-border bg-muted px-2.5 py-1.5 text-xs font-mono text-muted-foreground shrink-0">
            {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
          </span>
        </div>
      </div>

      {/* Featured Spotlight Row (2 wide columns when unfiltered) */}
      {featuredProjects.length > 0 && (
        <div className="pad-x flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Featured Flagship Works
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              Case Studies Available
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {featuredProjects.map((project) => (
              <TemplateCard key={project.name} {...project} featured />
            ))}
          </div>
        </div>
      )}

      {/* Archive Projects Grid */}
      <div className="pad-x flex flex-col gap-4">
        {featuredProjects.length > 0 && (
          <div className="border-b border-border pb-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Project Archive
            </span>
          </div>
        )}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 min-h-[260px]"
        >
          <AnimatePresence mode="popLayout">
            {regularProjects.length > 0 ? (
              regularProjects.map((project) => (
                <motion.div
                  key={project.name}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <TemplateCard {...project} featured={false} />
                </motion.div>
              ))
            ) : filteredProjects.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground mb-3">
                  <Search aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">No projects found</h3>
                <p className="text-xs text-muted-foreground mt-1 max-w-sm">
                  No projects matched &quot;{searchQuery || activeCategory}&quot;. Reset filters to view all projects.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-4 min-h-[44px] rounded-md border border-border bg-background px-4 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
