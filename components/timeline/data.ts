// Timelineページで表示するキャリア年表データ。
// 2003年〜2025年の主要な転機を、各年ごとの見出し・本文・キーワードでまとめている。
// 表示順は「時系列で読める物語」を優先するため昇順(古い→新しい)にしている。

import timelineData from "@/data/timeline.json";
import type { TimelineEntry, ClosingForce } from "@/types/timeline";

// --- Timeline 年表エントリ ---
export type { TimelineEntry, ClosingForce };

export const TIMELINE: TimelineEntry[] = timelineData.timeline;

// --- Closing セクション ---
export const CLOSING_FORCES: ClosingForce[] = timelineData.closingForces;
export const CLOSING_BODY: string[] = timelineData.closingBody;
