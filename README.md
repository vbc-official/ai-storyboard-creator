# AI Storyboard Creator

> **EN:** Translate scripts into shot-by-shot visual storyboards with camera angles, lenses, and motion cues | **VI:** Chuyển kịch bản thành bảng phân cảnh chi tiết kèm góc máy, tiêu cự và chuyển động
> **Target Users / Đối tượng:** Directors, Video Creators / Đạo diễn, Nhà sáng tạo video | **Group:** Global Bilingual | **Categories:** `Video & Audio, Design`

Translate scripts into shot-by-shot visual storyboards with camera angles, lenses, and motion cues. Chuyển kịch bản thành bảng phân cảnh chi tiết kèm góc máy, tiêu cự và chuyển động.

---

## When to Use / Khi nào sử dụng

- When turning a written script, voiceover, or scene outline into a shootable shot list and visual storyboard.
- When planning camera framing, lens choices, and movement to match emotional beats.
- When generating consistent frame-by-frame image prompts for AI storyboard visualization.
- When checking an existing shot list for continuity errors, jump cuts, or missing coverage.
- Khi cần chuyển kịch bản chữ, lời bình (VO) hoặc ý tưởng cảnh quay thành bảng phân cảnh quay dựng chi tiết.

## Workflow / Quy trình thực hiện

1. **Segment Script into Visual Beats (Chia kịch bản thành các nhịp hình ảnh):**
2. **Assign Shot Taxonomy & Framing (Gán cỡ cảnh & Góc máy chuẩn điện ảnh):**
3. **Specify Lens & Camera Movement (Chọn tiêu cự & Chuyển động máy):**
4. **Enforce Visual Continuity (Đảm bảo tính liên tục thị giác):**
5. **Write Image-Gen Frame Prompts (Viết prompt minh họa từng khung hình):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-storyboard-creator/SKILL.md](./skills/ai-storyboard-creator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-storyboard-creator/references/templates.md](./skills/ai-storyboard-creator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-storyboard-creator.git
```

### Antigravity (Plugin)
Copy `ai-storyboard-creator/` into your plugins directory / Chép thư mục `ai-storyboard-creator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-storyboard-creator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-storyboard-creator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-storyboard-creator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-storyboard-creator/SKILL.md` and bilingual templates in `skills/ai-storyboard-creator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"When turning a written script, voiceover, or scene outline into a shootable shot list and visual storyboard"*
- *"When planning camera framing, lens choices, and movement to match emotional beats"*
- *"When generating consistent frame-by-frame image prompts for AI storyboard visualization"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
