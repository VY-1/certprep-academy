import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, af as History, L as Link, B as BookOpen } from "./index-GkwhbHml.js";
import { a as Button, B as Badge } from "./button-CSJkTdf6.js";
import { g as getHistory, c as clearHistory } from "./studyHistory-fpzfG-G2.js";
import { T as TriangleAlert, H as House, C as ChevronUp, a as ChevronDown } from "./triangle-alert-DSt5BRwo.js";
import { C as Clock } from "./clock-DUtb5w1k.js";
import "./index-yAF8IH3H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor(seconds % 3600 / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  return `${m}m ${s}s`;
}
function AttemptCard({
  entry,
  index
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const domains = Object.entries(entry.domainBreakdown);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-xl overflow-hidden transition-colors duration-200 hover:border-primary/30 print:border print:border-gray-300 print:rounded-none print:mb-4",
      "data-ocid": `history.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setExpanded((v) => !v),
            className: "w-full text-left p-5 flex items-start gap-4 hover:bg-muted/20 transition-colors duration-200 print:cursor-default",
            "data-ocid": `history.toggle.${index + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `shrink-0 w-14 h-14 rounded-full flex flex-col items-center justify-center border-2 ${entry.passed ? "border-green-500/50 bg-green-500/10" : "border-destructive/50 bg-destructive/10"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `text-lg font-display font-bold leading-none ${entry.passed ? "text-green-600" : "text-destructive"}`,
                      children: [
                        entry.score,
                        "%"
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm leading-snug", children: entry.examName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground mt-0.5", children: entry.versionName })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `shrink-0 text-xs font-display font-semibold ${entry.passed ? "text-green-600 border-green-500/40 bg-green-500/10" : "text-destructive border-destructive/40 bg-destructive/10"}`,
                      children: entry.passed ? "PASSED" : "DID NOT PASS"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-2 text-xs font-body text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                    formatTime(entry.timeTaken)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(entry.date) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-muted-foreground mt-1 print:hidden", children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" }) })
            ]
          }
        ),
        (expanded || false) && domains.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-5 border-t border-border pt-4 print:block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: "Domain Breakdown" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: domains.map(([domain, stats]) => {
            const pct = stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 text-sm font-body",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 min-w-0 truncate text-foreground", children: domain }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-1.5 bg-muted/60 rounded-full overflow-hidden shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `h-full rounded-full ${pct >= 70 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-destructive"}`,
                      style: { width: `${pct}%` }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground shrink-0 w-20 text-right", children: [
                    stats.correct,
                    "/",
                    stats.total,
                    " (",
                    pct,
                    "%)"
                  ] })
                ]
              },
              domain
            );
          }) })
        ] })
      ]
    }
  );
}
function PrintDocument({ entries }) {
  const passed = entries.filter((e) => e.passed).length;
  const avgScore = entries.length > 0 ? Math.round(entries.reduce((s, e) => s + e.score, 0) / entries.length) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "print-document", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { style: { fontSize: 20, fontWeight: 700, marginBottom: 4 }, children: "CertPrep Academy — Study History" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { fontSize: 12, marginBottom: 16, color: "#555" }, children: [
      "Exported on",
      " ",
      (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "table",
      {
        style: {
          width: "100%",
          borderCollapse: "collapse",
          marginBottom: 20,
          fontSize: 12
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "4px 12px 4px 0", fontWeight: 600 }, children: "Total Attempts:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: entries.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "4px 12px 4px 24px", fontWeight: 600 }, children: "Passed:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: passed }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "4px 12px 4px 24px", fontWeight: 600 }, children: "Avg Score:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { children: [
            avgScore,
            "%"
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "table",
      {
        style: { width: "100%", borderCollapse: "collapse", fontSize: 11 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { backgroundColor: "#f3f4f6" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                style: {
                  textAlign: "left",
                  padding: "6px 8px",
                  borderBottom: "1px solid #e5e7eb"
                },
                children: "Date"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                style: {
                  textAlign: "left",
                  padding: "6px 8px",
                  borderBottom: "1px solid #e5e7eb"
                },
                children: "Exam"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                style: {
                  textAlign: "left",
                  padding: "6px 8px",
                  borderBottom: "1px solid #e5e7eb"
                },
                children: "Version"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                style: {
                  textAlign: "center",
                  padding: "6px 8px",
                  borderBottom: "1px solid #e5e7eb"
                },
                children: "Score"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                style: {
                  textAlign: "center",
                  padding: "6px 8px",
                  borderBottom: "1px solid #e5e7eb"
                },
                children: "Result"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                style: {
                  textAlign: "left",
                  padding: "6px 8px",
                  borderBottom: "1px solid #e5e7eb"
                },
                children: "Time"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: entries.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              style: { backgroundColor: i % 2 === 0 ? "#fff" : "#f9fafb" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    style: {
                      padding: "5px 8px",
                      borderBottom: "1px solid #e5e7eb"
                    },
                    children: new Date(entry.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric"
                    })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    style: {
                      padding: "5px 8px",
                      borderBottom: "1px solid #e5e7eb"
                    },
                    children: entry.examName
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    style: {
                      padding: "5px 8px",
                      borderBottom: "1px solid #e5e7eb"
                    },
                    children: entry.versionName
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "td",
                  {
                    style: {
                      padding: "5px 8px",
                      borderBottom: "1px solid #e5e7eb",
                      textAlign: "center",
                      fontWeight: 600
                    },
                    children: [
                      entry.score,
                      "%"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    style: {
                      padding: "5px 8px",
                      borderBottom: "1px solid #e5e7eb",
                      textAlign: "center",
                      fontWeight: 600,
                      color: entry.passed ? "#16a34a" : "#dc2626"
                    },
                    children: entry.passed ? "PASS" : "FAIL"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    style: {
                      padding: "5px 8px",
                      borderBottom: "1px solid #e5e7eb"
                    },
                    children: formatTime(entry.timeTaken)
                  }
                )
              ]
            },
            entry.id
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 24 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { fontSize: 14, fontWeight: 700, marginBottom: 12 }, children: "Domain Breakdown by Attempt" }),
      entries.map((entry) => {
        const domains = Object.entries(entry.domainBreakdown);
        if (domains.length === 0) return null;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: { marginBottom: 16, pageBreakInside: "avoid" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { fontSize: 11, fontWeight: 600, marginBottom: 4 }, children: [
                new Date(entry.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric"
                }),
                " — ",
                entry.versionName,
                " (",
                entry.score,
                "%)"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "table",
                {
                  style: {
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: 10
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: domains.map(([domain, stats]) => {
                    const pct = stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0;
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "2px 8px 2px 0", width: "60%" }, children: domain }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "td",
                        {
                          style: {
                            padding: "2px 8px",
                            color: pct >= 70 ? "#16a34a" : pct >= 50 ? "#d97706" : "#dc2626",
                            fontWeight: 600
                          },
                          children: [
                            stats.correct,
                            "/",
                            stats.total,
                            " (",
                            pct,
                            "%)"
                          ]
                        }
                      )
                    ] }, domain);
                  }) })
                }
              )
            ]
          },
          entry.id
        );
      })
    ] })
  ] });
}
function HistoryPage() {
  const [entries, setEntries] = reactExports.useState([]);
  const [confirmClear, setConfirmClear] = reactExports.useState(false);
  const printRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    setEntries(getHistory());
  }, []);
  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    clearHistory();
    setEntries([]);
    setConfirmClear(false);
  };
  const handleExportPDF = () => {
    window.print();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: printRef, className: "hidden print:block", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PrintDocument, { entries }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 py-10 px-4 print:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Study History" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground", children: "Track your progress and performance across all practice sessions." })
        ] }),
        entries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: handleExportPDF,
              "data-ocid": "history.export_button",
              className: "flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
                "Export as PDF"
              ]
            }
          ),
          !confirmClear ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "destructive",
              size: "sm",
              onClick: () => setConfirmClear(true),
              "data-ocid": "history.clear_button",
              className: "flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" }),
                "Reset Progress"
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-2 bg-destructive/10 border border-destructive/30 rounded-lg px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-destructive font-semibold", children: "This will permanently delete all study history." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => setConfirmClear(false),
                  "data-ocid": "history.cancel_clear_button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "destructive",
                  size: "sm",
                  onClick: handleClear,
                  "data-ocid": "history.confirm_clear_button",
                  className: "flex items-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" }),
                    "Yes, reset all"
                  ]
                }
              )
            ] })
          ] })
        ] })
      ] }),
      entries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border rounded-xl px-5 py-4 flex items-center gap-8 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: entries.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Total Attempts" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-green-600", children: entries.filter((e) => e.passed).length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Passed" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-display font-bold text-foreground", children: [
            Math.round(
              entries.reduce((sum, e) => sum + e.score, 0) / entries.length
            ),
            "%"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Avg Score" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: Math.round(
            entries.reduce((sum, e) => sum + e.score, 0) / entries.length
          ) >= 70 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600", children: "✓" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "✗" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Pass Rate" })
        ] })
      ] }),
      entries.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-20 border border-dashed border-border rounded-2xl flex flex-col items-center gap-5",
          "data-ocid": "history.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-7 h-7 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-xl text-foreground", children: "No exams taken yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground mt-1 max-w-xs", children: "Start practicing to see your history and track your progress!" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  asChild: true,
                  "data-ocid": "history.home_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4 mr-2" }),
                    "Back to Home"
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "history.start_exam_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/exams/$examId", params: { examId: "ptcb" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 mr-2" }),
                "Start Practicing"
              ] }) })
            ] })
          ]
        }
      ),
      entries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", "data-ocid": "history.list", children: entries.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AttemptCard, { entry, index: i }, entry.id)) })
    ] }) })
  ] });
}
export {
  HistoryPage
};
