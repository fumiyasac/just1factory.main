// Timelineページで表示するキャリア年表データの型定義。

export type TimelineEntry = {
  year: string;                 // 表示用の西暦
  subtitle: string;             // 一言テーマ
  paragraphs: string[];         // 本文(段落単位)
  keywords: string[];           // キーワードチップ
};

// Closingセクション: 3つの「力」を表す
export type ClosingForce = {
  era: string;                  // 時代を表す文
  force: string;                // 「力」の名前
};
