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
- No anime frames ship. The X, the ink and space are WebGL. (Amended 2026-12-14: the hand seal and the eyes panel, which were original SVG drawings, were removed at João's request.)
- Reduced motion, keyboard use and missing WebGL still get the whole content.

## Memorable moment

The visitor holds (mouse or space, no caption) or scrolls:

1. Right after the name, an X tears open in the middle of the void. It has no rim: the cut through the line curtain and the sky inside draw it. The dust is pulled into the tear.
2. The X spins faster and widens until it becomes sky, and white ink floods the screen. No title is shown.
3. The ink recedes into lensed space, the accretion disk appears, and the fall toward the black hole carries the projects.

(Amended 2026-12-14 at João's request, "queria que tu tirasse mesmo as bordas brancas no X [...] queria que tu tirasse a mão nova e o quadro dos olhos, e queria que iniciasse direto do X": the seal and the eyes were removed, the embers went with them, the X lost its white rim, and the opening starts on the X.)

## Direction contract

THESIS: The portfolio is a domain expansion. João's work opens the way Gojo's Unlimited Void opens: an X torn into space. The visitor falls through it toward a black hole and meets each project on the way down. It refuses the dark dev-portfolio default: a hero over a card grid with a neon accent and glowing edges.

OWN-WORLD: Drenched void (#05050a), with white ink (#eef0f5) as the second material in a manga-engraving language:
- hatching from SVG patterns clipped to each shape;
- ragged splatter edges;
- panels ruled in 1.5px white on solid void, each with a white tag chip and a caption box that breaks its bottom rule. The gutters between panels stay open so the fall shows through. (Amended after the build: a hatched gutter competed with the lensing.)
Six-Eyes blue (#4fc3ff) appears only in the Infinity ring and focus. iPEX purple (#8257f5) appears only on iPEX's two squares. The domain title stays removed. The X has no white rim; the line curtain stays whole until the X covers the screen, so the tear reads against it. The X interior shows only sky, and the disk appears only after the ink. (History: on 2026-12-11 João asked for an anime-cel opening, "que se aproximasse mais na arte e no desenho feito pelo studio MAPPA", with a painted hand seal, an eyes close-up and ember orange. On 2026-12-14 he asked to remove the hand and the eyes and start on the X, so the cel palette and the orange are gone.) Type: Noto Serif Display, condensed black, for names and titles; Archivo for text; JetBrains Mono for labels. No glows, no glass, and no gradients as chrome.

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
- No slit line under the name. (Amended: João asked to remove the hairline.)
- Primary action: the "Trabalho" link. Scrolling or holding continues the experience.

FORM: seed: none (pinned). The pin, in João's words: "eu gostaria que o tema do portifólio fosse escuro simulando a expansão de domínio do Satoru gojo [...] apareceria a mão do gojo como o selo do infinito, e os olhos, pode ser que nem no video, em um retangulo no centro [...] esse efeito do X girando antes de expandir completamente a tela para um fundo no espaço e buraco negro [...] a simulação de cair em um buraco negro, tendo a distorção do espaço e conseguindo ver as estrelas". (Amended 2026-12-14: the hand and the eyes from this pin were later removed at João's request; the X, its spin, the space and the fall remain.)
- Signature interaction: the scroll-scrubbed domain opening. Holding the mouse or the space bar plays it too, with no caption.
- Motion grammar:
  - ink: strokes draw on, hatching wipes in, splatter grows by threshold;
  - gravity: everything accelerates toward the center, lerped, and never bounces;
  - lensing: the WebGL black hole bends the starfield as the camera falls with the scroll.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- João's text is still pending for: the EFD case blocks, the second Chá de casa nova paragraph, and the Hardware line.
- iPEX has no domain of its own yet. Its link points to idea-dft.pages.dev.
