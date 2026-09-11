# Personal site visual specification V0.1.0

## Direction

Black deep space, cold silver metal, restrained white highlights, and a distant Earth. The scene should feel quiet and precise: a navigation instrument suspended in orbit, not a neon dashboard.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#050609` | Deep-space background |
| `--ice` | `#e7ecec` | Main text and cold highlights |
| `--cyan` | `#9aa6aa` | Low-saturation telemetry/status accent |
| `--line` | `rgba(190, 205, 207, .16)` | Dividers and orbital lines |

The accent must remain desaturated. Saturated cyan, electric blue, purple neon, and gradient-heavy sci-fi UI treatments are out of scope for the main visual language.

## Hero scene

- Desktop: Earth occupies roughly one third of the visual field, offset to the lower right.
- Satellite: a detailed metallic satellite in the upper-right orbital path, with restrained specular highlights.
- Background: sparse white stars and very low-contrast orbital lines.
- Lighting: one cool key light from the Earth side, one weak neutral fill, and a dark rim.
- Interaction: decorative only. The user must be able to read the page without rotating or clicking the model.

## Model contract

The final scene should accept two GLB assets:

- `public/models/earth.glb`: low-to-mid poly globe with material and texture maps.
- `public/models/satellite.glb`: detailed satellite model with separate solar panels and body materials.

Required metadata is recorded in `models/ASSET_MANIFEST.md` before any model is committed. The manifest must include source URL, license, author, download date, file size, and SHA-256.

## Responsive fallback

On narrow screens or low-power devices, replace the 3D scene with a static composition: a soft Earth glow, one satellite silhouette, and two orbital arcs. Text and navigation remain fully usable.

## Acceptance checks

- No saturated blue dominates the first viewport.
- The first viewport identifies Haoshen Dong and the research direction without interaction.
- Model credits and licenses are visible in the repository.
- Mobile layout remains readable with the 3D layer disabled.
- No asset requires Git LFS for the initial public site.
