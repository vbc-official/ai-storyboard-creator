---
name: ai-storyboard-creator
description: "Translate scripts into shot-by-shot visual storyboards with camera angles, lenses, and motion cues. Chuyển kịch bản thành bảng phân cảnh chi tiết kèm góc máy, tiêu cự và chuyển động."
metadata:
  title: "AI Storyboard Creator"
  group: "Global Bilingual"
  target_users: "Directors, Video Creators / Đạo diễn, Nhà sáng tạo video"
  menu_categories:
    - "Video & Audio"
    - "Design"
  version: "1.0.0"
---

# AI Storyboard Creator

Break down video scripts, commercials, short films, or explainers into shot-by-shot visual storyboards complete with shot sizes, camera angles, focal lengths, camera movement, continuity notes, and ready-to-use AI image generation prompts.
Chuyển hóa kịch bản video, TVC, phim ngắn hoặc video giải thích thành bảng phân cảnh (storyboard) từng cú máy kèm cỡ cảnh, góc máy, tiêu cự ống kính, chuyển động máy, quy tắc nối cảnh và prompt tạo ảnh minh họa.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- When turning a written script, voiceover, or scene outline into a shootable shot list and visual storyboard.
- When planning camera framing, lens choices, and movement to match emotional beats.
- When generating consistent frame-by-frame image prompts for AI storyboard visualization.
- When checking an existing shot list for continuity errors, jump cuts, or missing coverage.
- Khi cần chuyển kịch bản chữ, lời bình (VO) hoặc ý tưởng cảnh quay thành bảng phân cảnh quay dựng chi tiết.
- Khi cần chọn cỡ cảnh, góc máy, tiêu cự và chuyển động máy phù hợp với cảm xúc từng phân đoạn.
- Khi cần viết prompt tạo ảnh phân cảnh đồng nhất nhân vật và bối cảnh để trình bày ý tưởng.
- Khi cần rà soát danh sách cảnh quay để tránh lỗi nhảy cảnh (jump cut) hoặc sai hướng nhìn.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather or infer:
Thu thập hoặc suy luận các thông tin sau:

- **Script / Scene Beat (Kịch bản / Phân đoạn):** Dialogue, voiceover lines, or action description.
- **Aspect Ratio & Medium (Tỷ lệ khung hình & Định dạng):** 16:9 widescreen (YouTube/film) or 9:16 vertical (Shorts/Reels). Default: 16:9 cinematic.
- **Visual Style & Mood (Phong cách & Tông màu):** Realistic cinematic, documentary, minimalist studio, anime/illustration, or commercial. Default: Naturalistic cinematic.
- **Production Mode (Hình thức sản xuất):** Live-action shoot (needs lens/rig feasibility) or AI-generated video/animatic (needs detailed image prompts). Default: Hybrid (shootable specs + AI frame prompts).

If the user provides only a short script, segment it into logical visual beats and build the complete storyboard immediately.
Nếu người dùng chỉ đưa đoạn kịch bản ngắn, tự chia nhịp hình ảnh hợp lý và xuất bảng phân cảnh hoàn chỉnh ngay.

### Shot-Size & Emotional Impact Guide (Cỡ cảnh & Hiệu ứng cảm xúc)
- **EWS / WS (Toàn cảnh):** Establishes geography, scale, isolation, or atmospheric mood.
- **MS / MCU (Trung cảnh / Trung cận):** Ideal for dialogue, product handling, and natural presenter energy.
- **CU / ECU (Cận cảnh / Đặc tả):** Captures micro-expressions, tactile textures, and high-stakes turning points.
- **OTS / POV (Qua vai / Góc nhìn nhân vật):** Builds empathy and immerses the viewer in the subject's perspective.

### Continuity & Jump-Cut Prevention (Quy tắc nối cảnh mượt)
- Never cut from MS to MCU on the same axis without changing camera angle by at least 30 degrees.
- When a subject exits frame right, enter the next shot from frame left (unless intentionally showing a return journey).
- Lock lighting direction (e.g., key light always camera left) across all shots in the same scene.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Segment Script into Visual Beats (Chia kịch bản thành các nhịp hình ảnh):**
   - Split the script whenever the speaker intent, location, subject action, or emotional energy shifts (typically 2-5 seconds per shot for fast pacing, 5-10 seconds for narrative).
2. **Assign Shot Taxonomy & Framing (Gán cỡ cảnh & Góc máy chuẩn điện ảnh):**
   - Use standard shot sizes: `EWS` (Extreme Wide), `WS` (Wide), `MS` (Medium), `MCU` (Medium Close-Up), `CU` (Close-Up), `ECU` (Extreme Close-Up), `OTS` (Over-the-Shoulder), `POV`.
   - Choose intentional angles: `Eye-Level` (relatable), `Low Angle` (power/scale), `High Angle` (vulnerability/overview), `Dutch Angle` (tension).
3. **Specify Lens & Camera Movement (Chọn tiêu cự & Chuyển động máy):**
   - Pair focal lengths with intent: 24mm (environment/scale), 35mm (natural storytelling), 50mm (human perspective), 85mm+ (intimate portrait/compression).
   - Define movement: `Static`, `Pan`, `Tilt`, `Dolly In/Out`, `Tracking/Truck`, `Handheld`, or `Whip Pan` for transitions.
4. **Enforce Visual Continuity (Đảm bảo tính liên tục thị giác):**
   - Respect the 180-degree rule for dialogue/eyelines, maintain consistent screen direction (`L->R` or `R->L`), and anchor lighting/wardrobe descriptors across consecutive shots.
   - Apply the 30-degree / two-step shot-size rule between adjacent cuts on the same subject to prevent jarring jump cuts.
5. **Write Image-Gen Frame Prompts (Viết prompt minh họa từng khung hình):**
   - Craft concise English prompts for each shot combining: `[Shot Size + Angle] + [Subject & Action] + [Environment & Lighting] + [Lens/Style] + [Aspect Ratio]`.
   - Keep a locked character/wardrobe/setting phrase consistent across every prompt in the sequence.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Visual Style & Continuity Bible (Định hướng hình ảnh & Nhất quán):** Aspect ratio, color palette, lighting mood, and recurring character/prop lock descriptors.
2. **Shot-by-Shot Storyboard Table (Bảng phân cảnh chi tiết):** Columns: `Shot #`, `Time (s)`, `Shot Size & Angle`, `Lens & Movement`, `Visual Action & Composition`, `Audio / VO / SFX`, and `Continuity Note`.
3. **AI Storyboard Frame Prompts (Prompt tạo ảnh phân cảnh):** Copy-ready prompt per shot using locked character/environment phrasing for visual consistency.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify every storyboard against these checks and [references/templates.md](./references/templates.md):
Kiểm tra bảng phân cảnh theo các tiêu chí sau và mẫu tại [references/templates.md](./references/templates.md):

- [ ] Every shot uses standard taxonomy (`ECU`, `CU`, `MCU`, `MS`, `WS`, `OTS`) and a purposeful camera angle.
- [ ] Camera movements (`Static`, `Pan`, `Tilt`, `Dolly`, `Tracking`) serve the narrative beat rather than moving randomly.
- [ ] Adjacent shots avoid awkward jump cuts (vary shot size by at least two steps or change angle by 30+ degrees) and preserve screen direction / 180-degree eyelines.
- [ ] Image-gen prompts reuse consistent subject, wardrobe, lighting, and aspect-ratio tokens across all shots.
- [ ] Total shot durations align with the spoken script or target runtime.
- [ ] Every shot specifies both visual composition and corresponding audio/VO/SFX cue.
- [ ] Aspect ratio (16:9 vs. 9:16) is reflected in both framing notes and AI prompt `--ar` parameters.
- [ ] Lens choices match the emotional intent (wide for context, telephoto for intimacy or compression).
- [ ] Props, wardrobe, and light direction remain locked across consecutive shots in the same location.
- [ ] Each shot is practically shootable or clearly framed for AI animatic generation.
- [ ] Script-to-shot transitions preserve natural pacing without overcrowding a single 3-second shot.
- [ ] Bilingual terminology uses accurate Vietnamese film terms alongside standard English abbreviations (`ECU`, `OTS`, `Dolly`).
- [ ] Final table is scannable on set by a director, DP, and editor without extra prose decoding.
- [ ] Visual Continuity Bible defines lighting direction, color mood, and wardrobe locks upfront.
- [ ] Emotional pacing alternates wider breathing room with tight close-ups at key story turns.
- [ ] Transition cues (cut, whip pan, sound bridge) are explicitly noted where scene energy shifts.
- [ ] All shot timings account for natural dialogue pauses and breathing room between lines.
- [ ] Storyboard works seamlessly as both a live-action shoot guide and an AI image-gen prompt sheet.
