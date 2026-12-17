import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-storyboard-creator",
  "title": "AI Storyboard Creator - Translate scripts into shot-by-shot visual storyboards with camera angles, lenses, and motion cues | Chuyển kịch bản thành bảng phân cảnh chi tiết kèm góc máy, tiêu cự và chuyển động",
  "description": "Translate scripts into shot-by-shot visual storyboards with camera angles, lenses, and motion cues. Chuyển kịch bản thành bảng phân cảnh chi tiết kèm góc máy, tiêu cự và chuyển động. Target: Directors, Video Creators / Đạo diễn, Nhà sáng tạo video.",
  "prompts": [
    "When turning a written script, voiceover, or scene outline into a shootable shot list and visual storyboard",
    "When planning camera framing, lens choices, and movement to match emotional beats",
    "When generating consistent frame-by-frame image prompts for AI storyboard visualization"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
