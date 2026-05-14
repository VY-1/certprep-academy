import { c as createLucideIcon, u as useParams, d as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, B as BookOpen, S as Skeleton } from "./index-GkwhbHml.js";
import { a as Button, B as Badge } from "./button-CSJkTdf6.js";
import { d as useExamQuestions } from "./useExams-DE2BF_4g.js";
import { u as useExamStore } from "./examStore-CYRU80OM.js";
import { g as getDomainLabel, a as CircleX, C as CircleCheck } from "./exam-BaTgt9vo.js";
import { s as saveAttempt } from "./studyHistory-fpzfG-G2.js";
import { T as TriangleAlert, H as House, C as ChevronUp, a as ChevronDown } from "./triangle-alert-DSt5BRwo.js";
import { C as Clock } from "./clock-DUtb5w1k.js";
import { S as Shuffle } from "./shuffle-BzHZ_J8U.js";
import "./index-yAF8IH3H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode);
function formatElapsed(ms) {
  const totalSeconds = Math.floor(ms / 1e3);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor(totalSeconds % 3600 / 60);
  const s = totalSeconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  return `${m}m ${s}s`;
}
function domainAccuracyClass(pct) {
  if (pct >= 70) return "border-green-500/50 bg-green-500/10";
  if (pct >= 50) return "border-yellow-500/50 bg-yellow-500/10";
  return "border-destructive/50 bg-destructive/10";
}
function domainBarClass(pct) {
  if (pct >= 70) return "bg-green-500";
  if (pct >= 50) return "bg-yellow-500";
  return "bg-destructive";
}
function domainTextClass(pct) {
  if (pct >= 70) return "text-green-600";
  if (pct >= 50) return "text-yellow-600";
  return "text-destructive";
}
function DomainCard({
  domain,
  correct,
  total
}) {
  const pct = total > 0 ? Math.round(correct / total * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl border p-4 flex flex-col gap-3 ${domainAccuracyClass(
        pct
      )}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-medium text-foreground leading-tight", children: getDomainLabel(domain) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: `text-sm font-mono font-bold shrink-0 ${domainTextClass(pct)}`,
              children: [
                pct,
                "%"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 flex-1 bg-muted/60 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-full rounded-full transition-all duration-700 ${domainBarClass(pct)}`,
              style: { width: `${pct}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground shrink-0", children: [
            correct,
            "/",
            total
          ] })
        ] })
      ]
    }
  );
}
function QuestionReviewItem({
  question,
  index,
  selectedAnswer,
  wasSubmitted
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const correctIdx = Number(question.correctOptionIndex);
  const isCorrect = wasSubmitted && selectedAnswer === correctIdx;
  const isIncorrect = wasSubmitted && selectedAnswer !== correctIdx;
  const skipped = !wasSubmitted;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `results.review.item.${index + 1}`,
      className: `rounded-xl border overflow-hidden transition-smooth ${isCorrect ? "border-green-500/40 bg-green-500/5" : isIncorrect ? "border-destructive/40 bg-destructive/5" : "border-border bg-card"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setExpanded((v) => !v),
            className: "w-full text-left p-4 flex items-start gap-3 hover:bg-muted/20 transition-colors duration-200",
            "data-ocid": `results.review.toggle.${index + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold ${isCorrect ? "bg-green-500/20 text-green-600" : isIncorrect ? "bg-destructive/20 text-destructive" : "bg-muted text-muted-foreground"}`,
                  children: index + 1
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-foreground leading-snug", children: question.text }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
                  isCorrect && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-green-600 border-green-500/40 bg-green-500/10 text-[10px] py-0",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-2.5 h-2.5 mr-1" }),
                        " Correct"
                      ]
                    }
                  ),
                  isIncorrect && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-destructive border-destructive/40 bg-destructive/10 text-[10px] py-0",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-2.5 h-2.5 mr-1" }),
                        " Incorrect"
                      ]
                    }
                  ),
                  skipped && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-muted-foreground text-[10px] py-0",
                      children: "Skipped"
                    }
                  ),
                  !question.isScored && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-muted-foreground text-[10px] py-0",
                      children: "Unscored"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-muted-foreground", children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" }) })
            ]
          }
        ),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 flex flex-col gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1.5", children: question.options.map((opt, i) => {
            const isCorrectOpt = i === correctIdx;
            const isSelected = selectedAnswer === i;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-body border ${isCorrectOpt ? "border-green-500/50 bg-green-500/10 text-green-600" : isSelected && !isCorrectOpt ? "border-destructive/50 bg-destructive/10 text-destructive" : "border-transparent text-muted-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 shrink-0 rounded-full border flex items-center justify-center text-[10px] font-mono font-bold", children: String.fromCharCode(65 + i) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 min-w-0", children: opt }),
                  isCorrectOpt && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }),
                  isSelected && !isCorrectOpt && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3.5 h-3.5 shrink-0" })
                ]
              },
              opt
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 border border-border px-3 py-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-muted-foreground mb-1 uppercase tracking-wider", children: "Explanation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-foreground leading-relaxed", children: question.explanation })
          ] })
        ] })
      ]
    }
  );
}
function ResultsPage() {
  const { versionId } = useParams({ from: "/results/$versionId" });
  const { session, clearSession } = useExamStore();
  const navigate = useNavigate();
  const snapshotRef = reactExports.useRef(session);
  const historySavedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (session && session.versionId === versionId) {
      snapshotRef.current = session;
    }
  }, [session, versionId]);
  const { data: fetchedQuestions, isLoading: questionsLoading } = useExamQuestions(versionId);
  const snap = snapshotRef.current;
  reactExports.useEffect(() => {
    if (historySavedRef.current) return;
    if (!snap || snap.versionId !== versionId || !snap.isComplete) return;
    historySavedRef.current = true;
    const resolvedQuestions = (fetchedQuestions == null ? void 0 : fetchedQuestions.length) ? fetchedQuestions : snap.questions;
    const resolvedScored = resolvedQuestions.filter(
      (q) => q.isScored && snap.submitted[q.id]
    );
    const resolvedCorrect = resolvedScored.filter(
      (q) => snap.answers[q.id] === Number(q.correctOptionIndex)
    ).length;
    const resolvedTotal = resolvedScored.length;
    const resolvedPct = resolvedTotal > 0 ? Math.round(resolvedCorrect / resolvedTotal * 100) : 0;
    const resolvedPassed = resolvedPct >= 70;
    const resolvedElapsed = Math.floor((Date.now() - snap.startTime) / 1e3);
    const domainBreakdown = {};
    for (const q of resolvedScored) {
      const label = getDomainLabel(q.knowledgeDomain);
      const isCorrect = snap.answers[q.id] === Number(q.correctOptionIndex);
      if (domainBreakdown[label]) {
        domainBreakdown[label].total++;
        if (isCorrect) domainBreakdown[label].correct++;
      } else {
        domainBreakdown[label] = { correct: isCorrect ? 1 : 0, total: 1 };
      }
    }
    const versionName = snap.versionId.replace("ptcb-randomized", "Randomized Practice").replace("ptcb-v1", "PTCB Version 1").replace("ptcb-v2", "PTCB Version 2").replace("ptcb-v3", "PTCB Version 3");
    const entry = {
      id: `${snap.versionId}-${snap.startTime}`,
      versionId: snap.versionId,
      versionName,
      examName: snap.examId === "ptcb" ? "PTCB Exam" : snap.examId.toUpperCase(),
      date: new Date(snap.startTime).toISOString(),
      score: resolvedPct,
      passed: resolvedPassed,
      timeTaken: resolvedElapsed,
      domainBreakdown
    };
    saveAttempt(entry);
  }, [snap, versionId, fetchedQuestions]);
  if (!snap || snap.versionId !== versionId) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex-1 flex flex-col items-center justify-center py-16 px-4 text-center gap-6",
        "data-ocid": "results.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-7 h-7 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-xl text-foreground", children: "No results found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 max-w-xs", children: "It looks like you haven't completed this exam yet. Start an exam to see your results here." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", asChild: true, "data-ocid": "results.home_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4 mr-2" }),
              "Back to Home"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "results.start_exam_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/exam/$versionId", params: { versionId }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 mr-2" }),
              "Start Exam"
            ] }) })
          ] })
        ]
      }
    );
  }
  const { answers, submitted, startTime, examId } = snap;
  const questions = (fetchedQuestions == null ? void 0 : fetchedQuestions.length) ? fetchedQuestions : snap.questions;
  const elapsed = Date.now() - startTime;
  const scoredQuestions = questions.filter(
    (q) => q.isScored && submitted[q.id]
  );
  const correctCount = scoredQuestions.filter(
    (q) => answers[q.id] === Number(q.correctOptionIndex)
  ).length;
  const totalScored = scoredQuestions.length;
  const percentage = totalScored > 0 ? Math.round(correctCount / totalScored * 100) : 0;
  const passed = percentage >= 70;
  const domainMap = /* @__PURE__ */ new Map();
  for (const q of scoredQuestions) {
    const key = q.knowledgeDomain.__kind__;
    const existing = domainMap.get(key);
    const isCorrect = answers[q.id] === Number(q.correctOptionIndex);
    if (existing) {
      existing.total++;
      if (isCorrect) existing.correct++;
    } else {
      domainMap.set(key, {
        domain: q.knowledgeDomain,
        correct: isCorrect ? 1 : 0,
        total: 1
      });
    }
  }
  const handleRetake = () => {
    clearSession();
    navigate({ to: "/exams/$examId", params: { examId } });
  };
  const handleTryAnother = () => {
    clearSession();
    navigate({ to: "/exams/$examId", params: { examId } });
  };
  const handleHome = () => {
    clearSession();
    navigate({ to: "/" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 py-10 px-4", "data-ocid": "results.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto flex flex-col gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-8 text-center flex flex-col items-center gap-5 shadow-elevated",
        "data-ocid": "results.score_card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-20 h-20 rounded-full flex items-center justify-center ${passed ? "bg-green-500/15 border-2 border-green-500/40" : "bg-destructive/15 border-2 border-destructive/40"}`,
              children: passed ? /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-9 h-9 text-green-600" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-9 h-9 text-destructive" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: `font-display font-bold text-7xl leading-none ${passed ? "text-green-600" : "text-destructive"}`,
                children: [
                  percentage,
                  "%"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: `mt-2 text-sm px-4 py-1 font-display font-semibold ${passed ? "text-green-600 border-green-500/40 bg-green-500/10" : "text-destructive border-destructive/40 bg-destructive/10"}`,
                children: passed ? "PASSED" : "DID NOT PASS"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-body text-muted-foreground mt-2", children: passed ? "Outstanding work — you've met the PTCB standard!" : "Keep studying — you're building the right foundation." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-8 pt-2 border-t border-border w-full justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: correctCount }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Correct" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: totalScored - correctCount }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Incorrect" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: totalScored }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Scored" })
            ] }),
            elapsed > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-display font-bold text-foreground flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
                  formatElapsed(elapsed)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Time taken" })
              ] })
            ] })
          ] })
        ]
      }
    ),
    domainMap.size > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-6",
        "data-ocid": "results.domain_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-base text-foreground", children: "Knowledge Domain Breakdown" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
              "data-ocid": "results.domain_breakdown",
              children: Array.from(domainMap.values()).map(
                ({ domain, correct, total }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DomainCard,
                  {
                    domain,
                    correct,
                    total
                  },
                  domain.__kind__
                )
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground mt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 mr-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-green-500 inline-block" }),
              "≥70% (passing)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 mr-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block" }),
              "50–69% (needs review)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-destructive inline-block" }),
              "<50% (focus area)"
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-6",
        "data-ocid": "results.review_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-base text-foreground", children: "Full Answer Review" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs font-mono text-muted-foreground", children: [
              questions.length,
              " questions"
            ] })
          ] }),
          questionsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex flex-col gap-2",
              "data-ocid": "results.review.loading_state",
              children: ["sk1", "sk2", "sk3", "sk4", "sk5"].map((sk) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }, sk))
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex flex-col gap-2",
              "data-ocid": "results.review.list",
              children: questions.map((q, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                QuestionReviewItem,
                {
                  question: q,
                  index: i,
                  selectedAnswer: answers[q.id],
                  wasSubmitted: !!submitted[q.id]
                },
                q.id
              ))
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-wrap gap-3 justify-end pb-6",
        "data-ocid": "results.actions",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: handleHome,
              "data-ocid": "results.home_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4 mr-2" }),
                "Back to Home"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "secondary",
              onClick: handleTryAnother,
              "data-ocid": "results.try_another_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shuffle, { className: "w-4 h-4 mr-2" }),
                "Try Another Version"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: handleRetake, "data-ocid": "results.retake_button", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4 mr-2" }),
            "Retake This Version"
          ] })
        ]
      }
    )
  ] }) });
}
export {
  ResultsPage
};
