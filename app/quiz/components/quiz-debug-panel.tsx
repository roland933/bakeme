
"use client";

import { useState } from "react";
import { Bug, ChevronDown, ChevronUp } from "lucide-react";

import type { QuizScores } from "../types/result";
import type { QuizAnswer } from "../types/quiz";
import { pastries } from "../data/pastries";

interface QuizDebugPanelProps {
  scores: QuizScores;
  answers: QuizAnswer[];
}

const QuizDebugPanel = ({ scores, answers }: QuizDebugPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const highestScore = Math.max(...Object.values(scores));

  const sortedPastries = [...pastries].sort(
    (a, b) => scores[b.id] - scores[a.id],
  );

  const winningPastries = sortedPastries.filter(
    (pastry) => scores[pastry.id] === highestScore,
  );

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 overflow-hidden rounded-xl border border-[#D8A66F] bg-[#FFFCF6] shadow-xl">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between bg-[#80543A] px-4 py-3 text-white"
      >
        <span className="flex items-center gap-2 font-semibold">
          <Bug size={18} />
          Quiz Debug
        </span>

        {isOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
      </button>

      {isOpen && (
        <div className="max-h-[70vh] overflow-y-auto p-4">
          <div className="mb-4 flex justify-between text-sm text-[#80543A]">
            <span>Megválaszolt kérdések</span>
            <strong>{answers.length} / 8</strong>
          </div>

          <div className="flex flex-col gap-2">
            {sortedPastries.map((pastry) => {
              const score = scores[pastry.id];
              const isWinner = score === highestScore;

              return (
                <div
                  key={pastry.id}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                    isWinner
                      ? "border-[#D78E55] bg-[#FFF0E1]"
                      : "border-[#EADCCB] bg-white"
                  }`}
                >
                  <span className="text-sm font-medium text-[#573B2C]">
                    {pastry.id}
                  </span>

                  <span
                    className={`font-bold ${
                      isWinner ? "text-[#D07835]" : "text-[#795B46]"
                    }`}
                  >
                    {score} pont
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-lg bg-[#F8E8D4] p-3 text-sm text-[#80543A]">
            <p className="font-bold">
              {winningPastries.length > 1
                ? `Holtverseny: ${winningPastries.length} péksüti`
                : "Jelenlegi győztes"}
            </p>

            <p className="mt-1">
              {winningPastries.map((pastry) => pastry.id).join(", ")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizDebugPanel;
