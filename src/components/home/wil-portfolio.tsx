"use client";

import Link from "next/link";
import { WilCategoryNavigation } from "@/components/website/wil-category-navigation";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { WorkProject } from "@/lib/cms/work";
import { normalizeWorkProjectType } from "@/lib/work-project-types";

const categories = [
  { label: "All projects", type: "" },
  { label: "Business systems", type: "Business Systems" },
  { label: "E-commerce", type: "E-Commerce Websites" },
  { label: "Websites", type: "Websites" },
  { label: "Digital platforms", type: "SaaS Platforms" },
  { label: "Automation & AI", type: "Automation & AI" },
];

export function WilPortfolio({
  projects = [],
  home = true,
  preview = false,
}: {
  projects?: WorkProject[];
  home?: boolean;
  preview?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const reducedMotion = useReducedMotion();

  const visible = projects.filter(
    project =>
      !active ||
      normalizeWorkProjectType(project.project_type) ===
        categories[active].type
  );

  const pageCount = Math.max(1, Math.ceil(visible.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageProjects = visible.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  function changePage(next: number) {
    setPage(Math.max(1, Math.min(next, pageCount)));
    document.querySelector(".wil-animated-portfolio")
      ?.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "start"
      });
  }

  const transition = {
    duration: reducedMotion ? 0 : 0.3,
    ease: [0.25, 0.46, 0.45, 0.94] as const,
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={`wil-container wil-portfolio w4-portfolio wil-animated-portfolio ${
          home ? "" : "wil-premium-work-portfolio"
        }`}
        aria-label="Portfolio"
      >
        <div className="wil-portfolio-header">
          {home && <h2>Our work</h2>}

          <WilCategoryNavigation
            items={categories.map((category, index) => ({
              label: category.label,
              value: String(index),
            }))}
            value={String(active)}
            label="Project categories"
            onChange={next => {
              setActive(Number(next));
              setPage(1);
            }}
          />
        </div>



        <span className="sr-only" role="status" aria-live="polite">
          {visible.length} projects · Page {currentPage} of {pageCount}
        </span>

        <motion.div
          className="w4-projectgrid wil-animated-projectgrid"
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={`${active}-${currentPage}`}
              className="wil-filtered-projects"
              initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reducedMotion ? 0 : -4 }}
              transition={{
                duration: reducedMotion ? 0 : 0.17,
                ease: "easeInOut",
              }}
            >
            {pageProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{
                  opacity: 0,
                  y: reducedMotion ? 0 : 10,
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  ...transition,
                  delay: reducedMotion ? 0 : Math.min(index * 0.025, 0.1),
                }}
                className="w4-project"
                data-project-card
                data-project-category={normalizeWorkProjectType(
                  project.project_type
                )}
              >
                <Link
                  href={"/work/" + encodeURIComponent(project.slug)}
                  className="w4-project-main"
                  aria-label={"View " + project.title}
                >
                  {project.cover_image_url ? (
                    <div className="wil-project-image-frame">
                      <img
                        src={project.cover_image_url}
                        alt={project.title + " interface preview"}
                        width={640}
                        height={400}
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="w4-no-image">
                      No project image published
                    </div>
                  )}

                  <div className="w4-project-copy">
                    <h3>
                      {project.title}
                      {preview && <small className="wil-premium-demo">Demo</small>}
                    </h3>

                    <p>{project.project_type}</p>

                    <span
                      className="wil-project-arrow"
                      aria-hidden="true"
                    >
                      <ArrowRight size={19} strokeWidth={1.8} />
                    </span>
                  </div>
                </Link>

                {!preview &&
                  project.live_url &&
                  /^https?:\/\//i.test(project.live_url) && (
                    <a
                      className="w4-live"
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit website
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
              </motion.article>
            ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={transition}
            className="wil-portfolio-empty"
          >
            No projects published in this category yet.
          </motion.p>
        )}

        {!home && pageCount > 1 && (
          <div className="wil-work-pagination">
            <p className="wil-work-pagination-count" aria-live="polite">
              Showing {(currentPage - 1) * pageSize + 1}–{Math.min(
                currentPage * pageSize,
                visible.length
              )} of {visible.length} projects
            </p>

            {pageCount > 1 && (
              <nav className="wil-work-pagination-controls"
                aria-label="Project pagination">

                <button
                  type="button"
                  className="wil-work-page-direction"
                  disabled={currentPage === 1}
                  onClick={() => changePage(currentPage - 1)}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={18} strokeWidth={1.8} />
                </button>

                {Array.from({ length: pageCount }, (_, i) => i + 1)
                  .filter(n =>
                    n === 1 ||
                    n === pageCount ||
                    Math.abs(n - currentPage) <= 1 ||
                    pageCount <= 5
                  )
                  .map((n, i, numbers) => (
                    <span key={n} className="wil-work-page-group">
                      {i > 0 && n - numbers[i - 1] > 1 && (
                        <span className="wil-work-page-ellipsis"
                          aria-hidden="true">…</span>
                      )}

                      <button
                        type="button"
                        className="wil-work-page-number"
                        aria-label={`Page ${n}`}
                        aria-current={currentPage === n ? "page" : undefined}
                        onClick={() => changePage(n)}
                      >
                        {n}
                      </button>
                    </span>
                ))}

                <button
                  type="button"
                  className="wil-work-page-direction"
                  disabled={currentPage === pageCount}
                  onClick={() => changePage(currentPage + 1)}
                  aria-label="Next page"
                >
                  <ChevronRight size={18} strokeWidth={1.8} />
                </button>
              </nav>
            )}
          </div>
        )}

        {home && projects.length > 0 && (
          <Link className="w4-textlink" href="/work">
            View all work →
          </Link>
        )}
      </section>
    </MotionConfig>
  );
}
