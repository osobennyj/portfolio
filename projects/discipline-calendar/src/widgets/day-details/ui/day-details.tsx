import { TradeForm } from "@/features/trade-entry/ui/trade-form";
import { SkipForm } from "@/features/skip-entry/ui/skip-form";
import { useEffect, useRef, useState } from "react";

import { isDayFilled } from "@/entities/day/model/day-status";
import { parseDateKey } from "@/shared/lib/date";
import { Modal } from "@/shared/ui/modal";
import type { DayRecord, MoodTag, PositionType, SkippedTradeRecord, TradeRecord, TradeResult, ViolationTag } from "@/shared/types/trading";

interface DayDetailsProps {
  dayRecord: DayRecord;
  onAddTrade: (trade: TradeRecord) => void;
  onUpdateTrade: (trade: TradeRecord) => void;
  onDeleteTrade: (tradeId: string) => void;
  onAddSkipped: (record: SkippedTradeRecord) => void;
  onUpdateSkipped: (record: SkippedTradeRecord) => void;
  onDeleteSkipped: (recordId: string) => void;
  onUpdateComment: (comment: string) => void;
  onUpdateMood: (mood?: MoodTag) => void;
  onToggleNoTradeDay: (checked: boolean) => void;
  onAddAttachments: (files: File[]) => void;
  onClearDay: () => void;
}

const moodOptions: Array<{ value: MoodTag; label: string }> = [
  { value: "calm", label: "Calm" },
  { value: "neutral", label: "Neutral" },
  { value: "stressed", label: "Stressed" },
  { value: "tilted", label: "Tilted" },
];

const violationOptions: Array<{ label: string; value: ViolationTag }> = [
  { label: "FOMO", value: "fomo" },
  { label: "Revenge", value: "revenge" },
  { label: "Overtrade", value: "overtrade" },
  { label: "Impulse", value: "impulse" },
  { label: "Other", value: "other" },
];

const toAssetTicker = (asset: string): string => {
  const upper = asset.trim().toUpperCase();
  if (!upper) return "";
  const [rawTicker] = upper.split(/[\/\s-]/);
  if (rawTicker.endsWith("USDT") && rawTicker.length > 4) {
    return rawTicker.slice(0, -4);
  }
  return rawTicker;
};

const signed = (value: number): string => `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.abs(value).toFixed(2)}`;

const KEY_MISTAKE_MARKER = "[[KEY_MISTAKE]]";

const parseDayNotes = (raw: string): { comment: string; keyMistake: string } => {
  const markerIndex = raw.indexOf(KEY_MISTAKE_MARKER);
  if (markerIndex === -1) {
    return { comment: raw, keyMistake: "" };
  }

  const comment = raw.slice(0, markerIndex).trimEnd();
  const keyMistake = raw.slice(markerIndex + KEY_MISTAKE_MARKER.length).trim();
  return { comment, keyMistake };
};

const composeDayNotes = (comment: string, keyMistake: string): string => {
  const cleanComment = comment.trimEnd();
  const cleanKeyMistake = keyMistake.trim();
  if (!cleanKeyMistake) {
    return cleanComment;
  }
  if (!cleanComment) {
    return `${KEY_MISTAKE_MARKER} ${cleanKeyMistake}`;
  }
  return `${cleanComment}\n\n${KEY_MISTAKE_MARKER} ${cleanKeyMistake}`;
};

export const DayDetails = ({
  dayRecord,
  onAddTrade,
  onUpdateTrade,
  onDeleteTrade,
  onAddSkipped,
  onUpdateSkipped,
  onDeleteSkipped,
  onUpdateComment,
  onUpdateMood,
  onToggleNoTradeDay,
  onAddAttachments,
  onClearDay,
}: DayDetailsProps) => {
  const parsedNotes = parseDayNotes(dayRecord.comment);
  const [tradeDraft, setTradeDraft] = useState<TradeRecord | null>(null);
  const [skippedDraft, setSkippedDraft] = useState<SkippedTradeRecord | null>(null);
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [isSkippedModalOpen, setIsSkippedModalOpen] = useState(false);
  const [commentDraft, setCommentDraft] = useState(parsedNotes.comment);
  const [keyMistakeDraft, setKeyMistakeDraft] = useState(parsedNotes.keyMistake);
  const [moodDraft, setMoodDraft] = useState<MoodTag | "">(dayRecord.mood ?? "");
  const commentDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moodDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const commentTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const dayTitle = parseDateKey(dayRecord.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const trades = dayRecord.trades;
  const wins = trades.filter((trade) => trade.result === "win").length;
  const offPlan = trades.filter((trade) => !trade.byPlan).length;
  const totalRr = trades.reduce((sum, trade) => sum + (trade.result === "win" ? 1 : -1) * Math.abs(trade.rr), 0);
  const summary = !isDayFilled(dayRecord)
    ? "Nothing logged yet."
    : dayRecord.noTradeDay && trades.length === 0
      ? "On plan: a day without trades, on purpose."
      : offPlan > 0
        ? `Off plan: ${offPlan} of ${trades.length} ${trades.length === 1 ? "trade" : "trades"} broke the rules.`
        : trades.length > 0
          ? "On plan: every trade followed the rules."
          : "On plan: no trades taken.";

  useEffect(
    () => () => {
      if (commentDebounceRef.current) {
        clearTimeout(commentDebounceRef.current);
      }
      if (moodDebounceRef.current) {
        clearTimeout(moodDebounceRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    const textarea = commentTextareaRef.current;
    if (!textarea) {
      return;
    }
    textarea.style.height = "0px";
    textarea.style.height = `${Math.max(92, textarea.scrollHeight)}px`;
  }, [commentDraft]);

  const scheduleDayNoteSave = (nextComment: string, nextKeyMistake: string) => {
    if (commentDebounceRef.current) {
      clearTimeout(commentDebounceRef.current);
    }
    commentDebounceRef.current = setTimeout(() => {
      onUpdateComment(composeDayNotes(nextComment, nextKeyMistake));
    }, 450);
  };

  return (
    <section className="details sh-card" aria-label="Selected day">
      <h2 aria-live="polite">{dayTitle}</h2>
      <p>{summary}</p>
      {trades.length > 0 ? (
        <p>
          Won {wins} of {trades.length}, total <strong>{signed(totalRr)} RR</strong>.
        </p>
      ) : null}

      <div className="details__add">
        <button type="button" className="sh-btn ink" onClick={() => setIsTradeModalOpen(true)}>
          Add trade
        </button>
        <button type="button" className="sh-btn" onClick={() => setIsSkippedModalOpen(true)}>
          Add skipped
        </button>
      </div>

      {trades.length + dayRecord.skippedTrades.length > 0 ? (
        <ul className="entries">
          {trades.map((trade) => (
            <li key={trade.id}>
              <span>
                <strong>{toAssetTicker(trade.asset) || trade.asset}</strong> {trade.positionType}, {trade.result === "win" ? "won" : "lost"}
                <span className={trade.byPlan ? "mark green" : "mark red"}>{trade.byPlan ? "on plan" : "off plan"}</span>
              </span>
              <span className="entries__actions">
                <button type="button" aria-label={`Edit trade ${trade.asset}`} onClick={() => setTradeDraft(trade)}>
                  Edit
                </button>
                <button type="button" aria-label={`Delete trade ${trade.asset}`} onClick={() => onDeleteTrade(trade.id)}>
                  Delete
                </button>
              </span>
            </li>
          ))}
          {dayRecord.skippedTrades.map((record) => (
            <li key={record.id}>
              <span>
                <strong>{toAssetTicker(record.asset) || record.asset}</strong> would have {record.hypotheticalResult === "win" ? "won" : "lost"}
                <span className="mark">skipped</span>
              </span>
              <span className="entries__actions">
                <button type="button" aria-label={`Edit skipped trade ${record.asset}`} onClick={() => setSkippedDraft(record)}>
                  Edit
                </button>
                <button type="button" aria-label={`Delete skipped trade ${record.asset}`} onClick={() => onDeleteSkipped(record.id)}>
                  Delete
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="form">
        <label>
          Emotional state
          <select
            value={moodDraft}
            onChange={(event) => {
              const nextMood = event.target.value ? (event.target.value as MoodTag) : undefined;
              setMoodDraft(event.target.value as MoodTag | "");
              if (moodDebounceRef.current) {
                clearTimeout(moodDebounceRef.current);
              }
              moodDebounceRef.current = setTimeout(() => {
                onUpdateMood(nextMood);
              }, 300);
            }}
          >
            <option value="">Not set</option>
            {moodOptions.map((option) => (
              <option value={option.value} key={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Daily comment
          <textarea
            ref={commentTextareaRef}
            value={commentDraft}
            onChange={(event) => {
              const nextComment = event.target.value;
              setCommentDraft(nextComment);
              scheduleDayNoteSave(nextComment, keyMistakeDraft);
            }}
            rows={2}
          />
        </label>
        <label>
          Key mistake
          <input
            type="text"
            value={keyMistakeDraft}
            onChange={(event) => {
              const nextKeyMistake = event.target.value;
              setKeyMistakeDraft(nextKeyMistake);
              scheduleDayNoteSave(commentDraft, nextKeyMistake);
            }}
          />
        </label>
        <div className="details__foot">
          <label className="checkbox">
            <input type="checkbox" checked={Boolean(dayRecord.noTradeDay)} onChange={(event) => onToggleNoTradeDay(event.target.checked)} />
            No-trade day
          </label>
          <button
            type="button"
            className="link"
            onClick={() => {
              if (window.confirm("Clear this day? This will remove trades, skips, screenshots, and notes.")) {
                onClearDay();
              }
            }}
          >
            Clear day
          </button>
        </div>
      </div>

      {isTradeModalOpen && (
        <Modal label="Add trade" onClose={() => setIsTradeModalOpen(false)}>
            <TradeForm
              onAddTrade={(trade) => {
                onAddTrade(trade);
                setIsTradeModalOpen(false);
              }}
              onAddAttachments={onAddAttachments}
            />
        </Modal>
      )}

      {isSkippedModalOpen && (
        <Modal label="Add skipped trade" onClose={() => setIsSkippedModalOpen(false)}>
            <SkipForm
              onAddSkipped={(record) => {
                onAddSkipped(record);
                setIsSkippedModalOpen(false);
              }}
              onAddAttachments={onAddAttachments}
            />
        </Modal>
      )}

      {tradeDraft && (
        <Modal label="Edit trade" onClose={() => setTradeDraft(null)}>
            <article className="form">
              <h3>Edit trade</h3>
              <div className="form__grid">
                <input
                  value={tradeDraft.asset}
                  onChange={(event) =>
                    setTradeDraft({
                      ...tradeDraft,
                      asset: event.target.value,
                    })
                  }
                  aria-label="Asset" placeholder="Asset"
                />
                <select
                  aria-label="Type"
                  value={tradeDraft.positionType}
                  onChange={(event) =>
                    setTradeDraft({
                      ...tradeDraft,
                      positionType: event.target.value as PositionType,
                    })
                  }
                >
                  <option value="long">Long</option>
                  <option value="short">Short</option>
                </select>
                <select
                  aria-label="Result"
                  value={tradeDraft.result}
                  onChange={(event) =>
                    setTradeDraft({
                      ...tradeDraft,
                      result: event.target.value as TradeResult,
                    })
                  }
                >
                  <option value="win">Win</option>
                  <option value="lose">Loss</option>
                </select>
                <input
                  type="number"
                  step="0.1"
                  aria-label="Risk to reward"
                  value={tradeDraft.rr}
                  onChange={(event) =>
                    setTradeDraft({
                      ...tradeDraft,
                      rr: Number(event.target.value),
                    })
                  }
                />
                <select
                  aria-label="By plan"
                  value={tradeDraft.byPlan ? "by-plan" : "off-plan"}
                  onChange={(event) =>
                    setTradeDraft({
                      ...tradeDraft,
                      byPlan: event.target.value === "by-plan",
                      violationTag: event.target.value === "by-plan" ? undefined : (tradeDraft.violationTag ?? "fomo"),
                    })
                  }
                >
                  <option value="by-plan">By plan</option>
                  <option value="off-plan">Off plan</option>
                </select>
                {!tradeDraft.byPlan && (
                  <select
                    aria-label="What went wrong"
                    value={tradeDraft.violationTag ?? "fomo"}
                    onChange={(event) =>
                      setTradeDraft({
                        ...tradeDraft,
                        violationTag: event.target.value as ViolationTag,
                      })
                    }
                  >
                    {violationOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div className="details__add">
                <button
                  type="button"
                  className="sh-btn ink"
                  onClick={() => {
                    onUpdateTrade(tradeDraft);
                    setTradeDraft(null);
                  }}
                >
                  Save
                </button>
                <button type="button" className="sh-btn" onClick={() => setTradeDraft(null)}>
                  Cancel
                </button>
              </div>
            </article>
        </Modal>
      )}

      {skippedDraft && (
        <Modal label="Edit skipped trade" onClose={() => setSkippedDraft(null)}>
            <article className="form">
              <h3>Edit skipped trade</h3>
              <div className="form__grid">
                <input
                  value={skippedDraft.asset}
                  onChange={(event) =>
                    setSkippedDraft({
                      ...skippedDraft,
                      asset: event.target.value,
                    })
                  }
                  aria-label="Asset" placeholder="Asset"
                />
                <input
                  value={skippedDraft.reason}
                  onChange={(event) =>
                    setSkippedDraft({
                      ...skippedDraft,
                      reason: event.target.value,
                    })
                  }
                  aria-label="Reason" placeholder="Reason"
                />
                <select
                  aria-label="Result"
                  value={skippedDraft.hypotheticalResult}
                  onChange={(event) =>
                    setSkippedDraft({
                      ...skippedDraft,
                      hypotheticalResult: event.target.value as TradeResult,
                    })
                  }
                >
                  <option value="win">Win</option>
                  <option value="lose">Loss</option>
                </select>
                <input
                  type="number"
                  step="0.1"
                  aria-label="Risk to reward"
                  value={skippedDraft.hypotheticalRr}
                  onChange={(event) =>
                    setSkippedDraft({
                      ...skippedDraft,
                      hypotheticalRr: Number(event.target.value),
                    })
                  }
                />
              </div>
              <div className="details__add">
                <button
                  type="button"
                  className="sh-btn ink"
                  onClick={() => {
                    onUpdateSkipped(skippedDraft);
                    setSkippedDraft(null);
                  }}
                >
                  Save
                </button>
                <button type="button" className="sh-btn" onClick={() => setSkippedDraft(null)}>
                  Cancel
                </button>
              </div>
            </article>
        </Modal>
      )}
    </section>
  );
};
