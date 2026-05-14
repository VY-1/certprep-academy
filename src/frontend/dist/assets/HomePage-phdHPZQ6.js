import { c as createLucideIcon, j as jsxRuntimeExports, G as GraduationCap, B as BookOpen, L as Link, S as Skeleton } from "./index-GkwhbHml.js";
import { B as Badge, a as Button } from "./button-CSJkTdf6.js";
import { u as useExams } from "./useExams-DE2BF_4g.js";
import { C as Clock } from "./clock-DUtb5w1k.js";
import { T as Target, A as ArrowRight } from "./target-CHjkhTvo.js";
import "./index-yAF8IH3H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
function ExamCard({
  badge,
  name,
  description,
  versionCount,
  to,
  params,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "group bg-card border border-border hover:border-primary/50 rounded-xl p-6 flex flex-col gap-4 transition-all duration-200 hover:shadow-elevated",
      "data-ocid": `exams.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "secondary",
              className: "font-mono text-xs tracking-wider text-primary bg-primary/10 border-primary/20",
              children: badge
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-muted-foreground", children: [
            versionCount,
            " versions"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-snug", children: name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground leading-relaxed line-clamp-3", children: description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 pt-2 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground font-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3 text-accent" }),
              " 90 questions"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 text-accent" }),
              " 110 minutes"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              className: "w-full font-display font-semibold",
              "data-ocid": `exams.take_exam_button.${index}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to,
                  params,
                  children: [
                    "Take Practice Exam",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5 ml-1.5" })
                  ]
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
function ComingSoonCard({ badge, name, category, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative bg-card/60 border border-dashed border-border/60 rounded-xl p-6 flex flex-col gap-4 opacity-70",
      "data-ocid": `exams.coming_soon.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "font-mono text-xs tracking-wider text-muted-foreground border-muted-foreground/30",
              children: badge
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-body text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
            " Coming Soon"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-medium text-muted-foreground text-base", children: name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground/70", children: category })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-2 border-t border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            disabled: true,
            variant: "outline",
            className: "w-full font-display text-sm opacity-50 cursor-not-allowed",
            children: "Notify Me When Available"
          }
        ) })
      ]
    }
  );
}
const COMING_SOON = [
  {
    badge: "NHA",
    name: "Certified Clinical Medical Assistant",
    category: "Healthcare · Clinical & Administrative"
  },
  {
    badge: "NAPLEX",
    name: "North American Pharmacist Licensure Exam",
    category: "Pharmacy · Licensure"
  }
];
function HomePage() {
  const { data: exams, isLoading, isError } = useExams();
  const ptcbExam = exams == null ? void 0 : exams.find((e) => e.id.toLowerCase() === "ptcb");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden bg-card border-b border-border",
        style: {
          backgroundImage: "url('/assets/generated/hero-certprep.dim_1600x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top"
        },
        "data-ocid": "home.hero",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/80" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-6 py-20 px-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/25 rounded-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-3.5 h-3.5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-medium text-primary tracking-wide", children: "Professional Certification Training" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-5xl sm:text-6xl text-foreground leading-tight tracking-tight", children: [
                "CertPrep ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Academy" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-body text-muted-foreground/90 italic", children: "Prepare with confidence — pass with certainty" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground max-w-lg leading-relaxed", children: "Exam-accurate practice tests with instant explanations. Built for serious candidates who expect nothing less than a passing score." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-5 mt-2", children: [
              { icon: CircleCheckBig, text: "90–270 questions per mode" },
              { icon: Clock, text: "110-minute timed sessions" },
              { icon: BookOpen, text: "4 practice modes" },
              { icon: Target, text: "Instant explanations" }
            ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "flex items-center gap-1.5 text-xs font-body text-muted-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-accent flex-shrink-0" }),
                  text
                ]
              },
              text
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/exams/$examId",
                params: { examId: "ptcb" },
                className: "mt-2 inline-flex items-center gap-2 bg-primary text-primary-foreground font-display font-semibold text-sm px-6 py-2.5 rounded-lg hover:opacity-90 transition-smooth",
                "data-ocid": "home.hero.primary_button",
                children: [
                  "Start Practicing Now",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "flex-1 py-14 px-4 bg-background",
        "data-ocid": "home.exams.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-2xl text-foreground", children: "Available Certifications" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground mt-1", children: "Choose a certification exam to begin your practice session" })
          ] }),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
              "data-ocid": "exams.loading_state",
              children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-card border border-border rounded-xl p-6",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 mb-3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-40 mb-2" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full mb-1" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4 mb-4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" })
                  ]
                },
                i
              ))
            }
          ),
          isError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-12", "data-ocid": "exams.error_state", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground", children: "Unable to load exams. Please try again." }) }),
          !isLoading && !isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
              "data-ocid": "exams.list",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-full bg-accent/5 border border-accent/20 rounded-xl px-5 py-3 flex flex-wrap items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono font-semibold text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded", children: "NEW" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Full Pool Exam now available —" }),
                    " ",
                    "4 practice modes including a 270-question full-pool session covering the entire PTCB question bank."
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ExamCard,
                  {
                    id: "ptcb",
                    badge: "PTCB",
                    name: (ptcbExam == null ? void 0 : ptcbExam.name) ?? "Pharmacy Technician Certification Exam",
                    description: (ptcbExam == null ? void 0 : ptcbExam.description) ?? "Comprehensive practice modeled after the official PTCB exam covering pharmacology, drug interactions, sterile compounding, and more.",
                    versionCount: 4,
                    to: "/exams/$examId",
                    params: { examId: "ptcb" },
                    index: 1
                  }
                ),
                COMING_SOON.map((cs, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ComingSoonCard, { ...cs, index: i + 2 }, cs.badge))
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 px-4 bg-muted/40 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto text-center flex flex-col items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-8 h-8 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-foreground", children: "Exam-Accurate Practice" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground max-w-md leading-relaxed", children: "Every question is crafted to reflect the structure, difficulty, and topic distribution of the real certification exam—so your practice time translates directly to exam-day confidence." })
    ] }) })
  ] });
}
export {
  HomePage
};
