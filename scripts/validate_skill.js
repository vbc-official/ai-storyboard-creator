#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
