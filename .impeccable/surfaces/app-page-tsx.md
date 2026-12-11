---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/trabalho/ive/page.tsx"]
---

## Scope

Home (`app/page.tsx`) and the I.V.E. case page (`app/trabalho/ive/page.tsx`). Visitor mode: **Experience**. Build path: code-led (no image generation on this machine).

## Visitor, job, action

A recruiter or client evaluating João, or a small-business owner meeting iPEX. They learn who he is in the first viewport, open the domain, read the projects during the fall, and leave through one of two doors at the end: João (e-mail, LinkedIn, GitHub) or iPEX (its site).

## Proof and constraints

- Real content only: `content/projetos.ts`, the public repos, the iPEX `MARCA.md` and site.
- Client code and client data never appear.
- Bracketed placeholders stay visibly marked as pending.
- No anime frames ship. The hand seal and the eyes are original SVG drawings, never traced or embedded. They follow the anime's cel look, which João pinned with his MAPPA reference. The hand follows the pose of a line sketch João supplied, redrawn as our own curves; no image of it ships. (Amended 2026-12-11.) The X, the ink and space are WebGL.
- Reduced motion, keyboard use and missing WebGL still get the whole content.

## Memorable moment

The visitor holds (mouse or space, no caption) or scrolls:

1. The dust turns to embers. Gojo's right hand rises from the left with the index and middle fingers crossed: first a warm light outline, then the painted hand.
2. A panel opens on an extreme close-up of the eyes. The lids rise in two beats (heavy, a pause, wide open) and the irises light up cyan.
3. An X tears open behind them, spins, and white ink floods the screen. No title is shown.
4. The ink recedes into lensed space, the accretion disk appears, and the fall toward the black hole carries the projects.

## Direction contract

THESIS: The portfolio is a domain expansion. João's work opens the way Gojo's Unlimited Void opens: seal, eyes, then an X torn into space. The visitor falls through it toward a black hole and meets each project on the way down. It refuses the dark dev-portfolio default: a hero over a card grid with a neon accent and glowing edges.

OWN-WORLD: Drenched void (#05050a), with white ink (#eef0f5) as the second material in a manga-engraving language:
- hatching from SVG patterns clipped to each shape;
- ragged splatter edges;
- panels ruled in 1.5px white on solid void, each with a white tag chip and a caption box that breaks its bottom rule. The gutters between panels stay open so the fall shows through. (Amended after the build: a hatched gutter competed with the lensing.)
Six-Eyes blue (#4fc3ff) appears only in the irises, the Infinity ring and focus. iPEX purple (#8257f5) appears only on iPEX's two squares. (Amended 2026-12-11 at João's request, "que se aproximasse mais na arte e no desenho feito pelo studio MAPPA": the opening is painted as an anime cel. The hand gets pale flat skin, hard lilac shadows on the side away from the light, and only a faint ember warmth at its lower edge. (Re-amended the same day, when João asked for the hand "da mesma forma do desenho branco e usando de referencia a foto original do gojo".) The eyes get mauve skin, a teal-shadowed sclera with a lit crescent, small cyan irises with a sliver glint, and white and blue-grey hair clumps. Ember orange exists only during the seal. The iris glow belongs to the drawing, not to chrome. The domain title was removed. The X interior shows only sky, and the disk appears only after the ink.) Type: Noto Serif Display, condensed black, for names and titles; Archivo for text; JetBrains Mono for labels. No glows, no glass, and no gradients as chrome.

STORY:
1. In the first viewport the visitor learns who João is and what he builds.
2. Scrolling, or holding, opens the domain.
3. During the fall, the projects pass as panels: I.V.E., the EFD case, Isis-Assist, UP API Hub, Chá de casa nova, then the smaller works.
4. The visitor meets iPEX "em abertura", with the I.V.E as product 01.
5. At the horizon the visitor picks a door: e-mail, LinkedIn or GitHub, or the iPEX site.

FIRST VIEWPORT:
- Full-bleed void. Ink dust drifts, slows near the pointer and never touches it (Infinity).
- Top rule: J.P.M. on the left; Trabalho, iPEX, Contato and GitHub (with an authored SVG arrow) on the right.
- The name opens the page on two lines, in condensed serif at clamp(44px, min(14.5vw, 17svh), 168px), so each line holds down to 320px. No label above it. (Amended after the build: the old 64–68px floor broke the name into three or four lines on phones.)
- Under the name: the description (19–24px) beside a mono meta column holding the stack list and "Foz do Iguaçu/PR · aberto a propostas".
- No slit line under the name. The panel appears only once it opens. (Amended: João asked to remove the hairline.)
- Primary action: the "Trabalho" link. Scrolling or holding continues the experience.

FORM: seed: none (pinned). The pin, in João's words: "eu gostaria que o tema do portifólio fosse escuro simulando a expansão de domínio do Satoru gojo [...] apareceria a mão do gojo como o selo do infinito, e os olhos, pode ser que nem no video, em um retangulo no centro [...] esse efeito do X girando antes de expandir completamente a tela para um fundo no espaço e buraco negro [...] a simulação de cair em um buraco negro, tendo a distorção do espaço e conseguindo ver as estrelas".
- Signature interaction: the scroll-scrubbed domain opening. Holding the mouse or the space bar plays it too, with no caption.
- Motion grammar:
  - ink: strokes draw on, hatching wipes in, splatter grows by threshold;
  - gravity: everything accelerates toward the center, lerped, and never bounces;
  - lensing: the WebGL black hole bends the starfield as the camera falls with the scroll.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- João's text is still pending for: the EFD case blocks, the second Chá de casa nova paragraph, and the Hardware line.
- iPEX has no domain of its own yet. Its link points to idea-dft.pages.dev.
