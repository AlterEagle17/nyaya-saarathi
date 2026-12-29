"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Paperclip,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import {
  type AiConversation,
  type CustomIntakeData,
} from "@/features/individual/ai-workflow-store";
import {
  PREDEFINED_CATEGORIES,
  type GuidedQuestion,
} from "@/features/individual/predefined-questionnaires";

interface GuidedIntakePanelProps {
  conv: AiConversation;
  onSaveConv: (updated: AiConversation) => void;
  onContinueToProofs: (updated: AiConversation) => void;
}

const DEFAULT_CUSTOM_INTAKE: CustomIntakeData = {
  title: "",
  category: "Consumer Complaints",
  description: "",
  incidentDate: "",
  parties: "",
  relief: "",
};

export function GuidedIntakePanel({
  conv,
  onSaveConv,
  onContinueToProofs,
}: GuidedIntakePanelProps) {
  const isPredefined = conv.intakeMode === "predefined";

  // Custom Case local form state
  const [customForm, setCustomForm] = React.useState<CustomIntakeData>(
    conv.customIntake ?? {
      ...DEFAULT_CUSTOM_INTAKE,
      title: conv.title !== "New Custom Legal Case" ? conv.title : "",
    }
  );
  const [customError, setCustomError] = React.useState<string | null>(null);

  // Predefined Questionnaire state
  const categoryConfig = React.useMemo(
    () =>
      PREDEFINED_CATEGORIES.find((c) => c.label === conv.intakeCategory) ??
      PREDEFINED_CATEGORIES[0],
    [conv.intakeCategory]
  );
  const questions = categoryConfig?.questions ?? [];
  const [answers, setAnswers] = React.useState<Record<string, string | string[]>>(
    conv.questionnaireAnswers ?? {}
  );
  const [stepIdx, setStepIdx] = React.useState(0);
  const [reviewMode, setReviewMode] = React.useState(false);
  const [qError, setQError] = React.useState<string | null>(null);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    setCustomForm(
      conv.customIntake ?? {
        ...DEFAULT_CUSTOM_INTAKE,
        title: conv.title !== "New Custom Legal Case" ? conv.title : "",
      }
    );
    setAnswers(conv.questionnaireAnswers ?? {});
    setStepIdx(0);
    setReviewMode(false);
    setCustomError(null);
    setQError(null);
    setSavedNotice(null);
  }, [conv.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAttachFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const names = Array.from(fileList).map((f) => f.name);
    const merged = Array.from(new Set([...conv.files, ...names]));
    onSaveConv({ ...conv, files: merged, timestamp: "Just now" });
    setSavedNotice(`Attached ${names.length} file(s) to this case draft.`);
  };

  const handleRemoveFile = (name: string) => {
    onSaveConv({
      ...conv,
      files: conv.files.filter((f) => f !== name),
    });
  };

  /* -------------------- Custom Case Handlers -------------------- */
  const buildUpdatedCustomConv = (nextStage?: string): AiConversation => ({
    ...conv,
    title: customForm.title.trim() || conv.title,
    intakeCategory: customForm.category,
    customIntake: customForm,
    stage: nextStage ?? conv.stage,
    timestamp: "Just now",
    messages:
      customForm.description.trim().length > 0
        ? [
            conv.messages[0] ?? {
              role: "ai",
              time: "Just now",
              text: "Custom case intake started.",
            },
            {
              role: "user",
              time: "Just now",
              text: customForm.description.trim(),
            },
          ]
        : conv.messages,
  });

  const handleSaveCustomDraft = () => {
    onSaveConv(buildUpdatedCustomConv("Draft Saved"));
    setSavedNotice("Custom case draft saved locally.");
  };

  const handleContinueCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customForm.title.trim() || !customForm.description.trim()) {
      setCustomError("Please enter a case title and incident description to continue.");
      return;
    }
    setCustomError(null);
    onContinueToProofs(buildUpdatedCustomConv("Ready for Proof Upload"));
  };

  /* -------------------- Predefined Questionnaire Handlers -------------------- */
  const currentQuestion: GuidedQuestion | undefined = questions[stepIdx];

  const isAnswered = (q: GuidedQuestion): boolean => {
    const val = answers[q.id];
    if (Array.isArray(val)) return val.length > 0;
    return typeof val === "string" && val.trim().length > 0;
  };

  const handleNextQuestion = () => {
    if (currentQuestion?.required && !isAnswered(currentQuestion)) {
      setQError("Please answer this required question before continuing.");
      return;
    }
    setQError(null);
    const updated = {
      ...conv,
      questionnaireAnswers: answers,
      stage: "Information Collection",
      timestamp: "Just now",
    };
    onSaveConv(updated);

    if (stepIdx + 1 < questions.length) {
      setStepIdx((i) => i + 1);
    } else {
      setReviewMode(true);
    }
  };

  const handleSaveQuestionnaire = () => {
    onSaveConv({
      ...conv,
      questionnaireAnswers: answers,
      stage: "Draft Saved",
      timestamp: "Just now",
    });
    setSavedNotice("Questionnaire progress saved locally.");
  };

  const handleSubmitQuestionnaire = () => {
    const summaryText = questions
      .map((q) => {
        const v = answers[q.id];
        const formatted = Array.isArray(v) ? v.join(", ") : v || "Not provided";
        return `${q.prompt} — ${formatted}`;
      })
      .join("\n");

    onContinueToProofs({
      ...conv,
      intakeCategory: categoryConfig?.label ?? conv.intakeCategory,
      questionnaireAnswers: answers,
      stage: "Ready for Proof Upload",
      timestamp: "Just now",
      messages: [
        conv.messages[0] ?? {
          role: "ai",
          time: "Just now",
          text: "Guided questionnaire completed.",
        },
        {
          role: "user",
          time: "Just now",
          text: summaryText,
        },
      ],
    });
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-7 bg-ivory/35">
      <div className="max-w-3xl mx-auto space-y-6">
        {savedNotice ? (
          <div
            role="status"
            className="px-4 py-2.5 rounded-sm bg-lime/40 border border-ink/15 text-xs font-medium text-ink flex items-center gap-2"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{savedNotice}</span>
          </div>
        ) : null}

        {isPredefined && categoryConfig ? (
          /* -------------------- PREDEFINED QUESTIONNAIRE -------------------- */
          <div className="bg-white border border-ink/15 rounded-sm p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ink/10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cobalt">
                  Guided Questionnaire · {categoryConfig.label}
                </p>
                <h2 className="font-display font-bold text-lg text-ink mt-0.5">
                  {reviewMode
                    ? "Review Your Answers"
                    : `Question ${stepIdx + 1} of ${questions.length}`}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleSaveQuestionnaire}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-ink/20 bg-ivory text-xs font-semibold text-ink hover:border-cobalt cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save Progress</span>
              </button>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 w-full bg-ink/10 rounded-sm overflow-hidden">
              <div
                className="h-full bg-cobalt transition-all"
                style={{
                  width: `${
                    reviewMode
                      ? 100
                      : Math.round(((stepIdx + 1) / Math.max(1, questions.length)) * 100)
                  }%`,
                }}
              />
            </div>

            {!reviewMode && currentQuestion ? (
              <div className="space-y-4">
                <label className="block font-display font-semibold text-base text-ink">
                  {currentQuestion.prompt}
                  {currentQuestion.required ? (
                    <span className="text-cobalt ml-1">*</span>
                  ) : null}
                </label>

                {currentQuestion.type === "yes_no" && (
                  <div className="grid grid-cols-2 gap-3 max-w-sm">
                    {["Yes", "No"].map((opt) => {
                      const active = answers[currentQuestion.id] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setAnswers({ ...answers, [currentQuestion.id]: opt });
                            setQError(null);
                          }}
                          className={`py-2.5 px-4 rounded-sm border text-sm font-semibold cursor-pointer ${
                            active
                              ? "bg-cobalt text-white border-cobalt"
                              : "bg-ivory/60 text-ink border-ink/20 hover:border-cobalt"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuestion.type === "single" && currentQuestion.options && (
                  <div className="space-y-2">
                    {currentQuestion.options.map((opt) => {
                      const active = answers[currentQuestion.id] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setAnswers({ ...answers, [currentQuestion.id]: opt });
                            setQError(null);
                          }}
                          className={`w-full text-left py-2.5 px-4 rounded-sm border text-sm font-medium cursor-pointer ${
                            active
                              ? "bg-cobalt text-white border-cobalt"
                              : "bg-ivory/50 text-ink border-ink/20 hover:border-cobalt"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuestion.type === "multi" && currentQuestion.options && (
                  <div className="space-y-2">
                    {currentQuestion.options.map((opt) => {
                      const currentArr = Array.isArray(answers[currentQuestion.id])
                        ? (answers[currentQuestion.id] as string[])
                        : [];
                      const checked = currentArr.includes(opt);
                      return (
                        <label
                          key={opt}
                          className={`flex items-center gap-3 py-2.5 px-4 rounded-sm border text-sm cursor-pointer ${
                            checked
                              ? "bg-cobalt/10 border-cobalt text-ink font-medium"
                              : "bg-ivory/50 border-ink/20 text-ink"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => {
                              const next = checked
                                ? currentArr.filter((x) => x !== opt)
                                : [...currentArr, opt];
                              setAnswers({ ...answers, [currentQuestion.id]: next });
                              setQError(null);
                            }}
                            className="rounded-sm border-ink/30 text-cobalt"
                          />
                          <span>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                )}

                {(currentQuestion.type === "amount" ||
                  currentQuestion.type === "text" ||
                  currentQuestion.type === "date") && (
                  <input
                    type={
                      currentQuestion.type === "amount"
                        ? "number"
                        : currentQuestion.type === "date"
                        ? "date"
                        : "text"
                    }
                    value={
                      typeof answers[currentQuestion.id] === "string"
                        ? (answers[currentQuestion.id] as string)
                        : ""
                    }
                    onChange={(e) => {
                      setAnswers({ ...answers, [currentQuestion.id]: e.target.value });
                      setQError(null);
                    }}
                    placeholder={currentQuestion.placeholder}
                    className="w-full h-11 px-3.5 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
                  />
                )}

                {qError ? (
                  <p className="text-xs font-medium text-cobalt">{qError}</p>
                ) : null}

                <div className="pt-4 border-t border-ink/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={stepIdx === 0}
                    onClick={() => {
                      setQError(null);
                      setStepIdx((i) => Math.max(0, i - 1));
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-ink/20 bg-white text-xs font-semibold text-ink disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-ink transition-colors cursor-pointer"
                  >
                    <span>
                      {stepIdx + 1 === questions.length ? "Review Answers" : "Next"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              /* Review Answers Step */
              <div className="space-y-5">
                <div className="divide-y divide-ink/10 border border-ink/15 rounded-sm">
                  {questions.map((q, idx) => {
                    const val = answers[q.id];
                    const display = Array.isArray(val)
                      ? val.join(", ")
                      : val || "Not provided";
                    return (
                      <div
                        key={q.id}
                        className="p-3.5 flex items-start justify-between gap-3 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-ink">{q.prompt}</p>
                          <p className="text-ink/70 mt-0.5">{display}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setReviewMode(false);
                            setStepIdx(idx);
                          }}
                          className="text-cobalt font-semibold hover:underline shrink-0 cursor-pointer"
                        >
                          Edit
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Optional Document Attachment */}
                <AttachmentBox
                  files={conv.files}
                  onAttach={handleAttachFiles}
                  onRemove={handleRemoveFile}
                />

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setReviewMode(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-ink/20 bg-white text-xs font-semibold text-ink cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to Questions</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSubmitQuestionnaire}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-ink transition-colors cursor-pointer"
                  >
                    <span>Continue to Supporting Proofs</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* -------------------- CUSTOM CASE INTAKE FORM -------------------- */
          <form
            onSubmit={handleContinueCustom}
            className="bg-white border border-ink/15 rounded-sm p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ink/10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cobalt">
                  Custom Case Intake · Free-Form
                </p>
                <h2 className="font-display font-bold text-lg text-ink mt-0.5">
                  Describe Your Legal Issue
                </h2>
              </div>
              <button
                type="button"
                onClick={handleSaveCustomDraft}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-ink/20 bg-ivory text-xs font-semibold text-ink hover:border-cobalt cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save Draft</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="custom-title"
                  className="block text-xs font-semibold uppercase tracking-wide text-ink/80 mb-1"
                >
                  Case Title *
                </label>
                <input
                  id="custom-title"
                  type="text"
                  value={customForm.title}
                  onChange={(e) =>
                    setCustomForm({ ...customForm, title: e.target.value })
                  }
                  placeholder="e.g., Unpaid Consulting Invoice"
                  className="w-full h-11 px-3 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="custom-cat"
                  className="block text-xs font-semibold uppercase tracking-wide text-ink/80 mb-1"
                >
                  Legal Category
                </label>
                <select
                  id="custom-cat"
                  value={customForm.category}
                  onChange={(e) =>
                    setCustomForm({ ...customForm, category: e.target.value })
                  }
                  className="w-full h-11 px-3 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
                >
                  {PREDEFINED_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.label}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="custom-desc"
                className="block text-xs font-semibold uppercase tracking-wide text-ink/80 mb-1"
              >
                Detailed Incident Description *
              </label>
              <textarea
                id="custom-desc"
                rows={4}
                value={customForm.description}
                onChange={(e) =>
                  setCustomForm({ ...customForm, description: e.target.value })
                }
                placeholder="Explain what happened in your own words, including key amounts, communications, and timeline..."
                className="w-full p-3 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="custom-date"
                  className="block text-xs font-semibold uppercase tracking-wide text-ink/80 mb-1"
                >
                  Key Incident Date
                </label>
                <input
                  id="custom-date"
                  type="date"
                  value={customForm.incidentDate}
                  onChange={(e) =>
                    setCustomForm({ ...customForm, incidentDate: e.target.value })
                  }
                  className="w-full h-11 px-3 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="custom-parties"
                  className="block text-xs font-semibold uppercase tracking-wide text-ink/80 mb-1"
                >
                  Relevant Parties
                </label>
                <input
                  id="custom-parties"
                  type="text"
                  value={customForm.parties}
                  onChange={(e) =>
                    setCustomForm({ ...customForm, parties: e.target.value })
                  }
                  placeholder="e.g., Me & Apex Electronics Pvt. Ltd."
                  className="w-full h-11 px-3 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="custom-relief"
                className="block text-xs font-semibold uppercase tracking-wide text-ink/80 mb-1"
              >
                Requested Resolution
              </label>
              <input
                id="custom-relief"
                type="text"
                value={customForm.relief}
                onChange={(e) =>
                  setCustomForm({ ...customForm, relief: e.target.value })
                }
                placeholder="e.g., Refund of ₹34,500 or formal legal notice"
                className="w-full h-11 px-3 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
              />
            </div>

            <AttachmentBox
              files={conv.files}
              onAttach={handleAttachFiles}
              onRemove={handleRemoveFile}
            />

            {customError ? (
              <p className="text-xs font-medium text-cobalt">{customError}</p>
            ) : null}

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-ink transition-colors cursor-pointer"
              >
                <span>Continue to Supporting Proofs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function AttachmentBox({
  files,
  onAttach,
  onRemove,
}: {
  files: string[];
  onAttach: (files: FileList | null) => void;
  onRemove: (name: string) => void;
}) {
  return (
    <div className="p-4 rounded-sm border border-dashed border-ink/25 bg-ivory/50 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink inline-flex items-center gap-1.5">
          <Upload className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
          Supporting Documents (Optional)
        </span>
        <label className="px-3 py-1.5 rounded-sm border border-ink/20 bg-white hover:border-cobalt text-xs font-semibold text-ink cursor-pointer">
          Attach Files
          <input
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            className="sr-only"
            onChange={(e) => onAttach(e.target.files)}
          />
        </label>
      </div>
      {files.length > 0 ? (
        <ul className="space-y-1.5">
          {files.map((fn) => (
            <li
              key={fn}
              className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-sm bg-white border border-ink/15 text-xs"
            >
              <span className="inline-flex items-center gap-1.5 truncate text-ink">
                <Paperclip className="h-3 w-3 text-cobalt shrink-0" aria-hidden="true" />
                {fn}
              </span>
              <button
                type="button"
                onClick={() => onRemove(fn)}
                aria-label={`Remove ${fn}`}
                className="text-ink/50 hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[11px] text-ink/55">
          Accepted formats: PDF, JPG, PNG (metadata saved locally in demo mode).
        </p>
      )}
    </div>
  );
}
