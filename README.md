# BPC Demo (web)

Black Powder Crusade's demo, Abbot's Gate: ten rounds, the Thorn Abbot and the Shadow. Play it at
https://juanprg.github.io/bpc-demo/ (Showcase: no damage taken; Demo: the real thing).

Built with Godot 4.7 (web, single-threaded). The art ships as extra packs (`bpc_art*.pck`) to stay under GitHub's
100 MB file limit. Textures come in two packs (`bpc_tex_s3tc.pck` for desktop GPUs, `bpc_tex_etc2.pck`
for phones); the page downloads only the one the browser's GPU reads. `shader_warm.js` compiles the game's slow shaders
in the background while it downloads (`shaders.json`), so the first round starts without a long freeze.
