---
name: adapt-classseats-layout
description: Adapt the ClassSeats seating chart in index.html to a teacher’s classroom sketch, description, or floor plan. Use when changing the room, desk groups, front of the class, or seat locations, either by overlaying seats on an image or drawing the room in SVG.
---

# Adapt the ClassSeats floor plan

## Map the room

1. Inspect the supplied plan and the current `index.html`. Locate the teaching wall, student desks, aisles, doors, and teacher’s desk. Exclude teacher seating. Keep private photos, names, and rosters out of the repository.
2. Make a short inventory for each pod with its label, row from the teaching wall, desk count, and position. Prefer the teacher’s stated counts over a generated image. Ask about discrepancies that affect capacity or seating order. Use a reasonable estimate for decorative details.
3. If a plan is needed, help the teacher prepare a top-down reference from a sketch or a description. A useful image prompt is “Draw my classroom directly from above, with the board at the top. Keep the following groups, desk counts, and aisles in their stated positions. Leave out people, names, and seat labels.” Append the room inventory. Check the result against that inventory.

## Build one coordinate system

Keep the app usable by opening `index.html` directly. Preserve the `#classroom-svg` element, its referenced definitions, and the interactive `#pods-layer` above the static drawing. Follow the teacher’s choice of rendering method. If unspecified, prefer editable SVG.

- **Image background.** Use an approved, anonymous floor plan. Match the SVG viewBox to its aspect ratio. Embed the image as a data URI in an SVG `<image>` spanning that viewBox, behind the seats, with `pointer-events="none"`. Remove the previous room drawing. If the plan already depicts desks, use matching hit areas and label overlays, keeping selection and locks visible. Avoid a second set of furniture. If the image is letterboxed, include its offsets when mapping points. For a displayed image at `(x0, y0)` with width `W` and height `H`, map source pixel `(u, v)` to `(x0 + W*u/imageWidth, y0 + H*v/imageHeight)`.
- **SVG redraw.** Replace the static room elements with vector walls, board, fixed furniture, and orientation labels. Keep the aisles clear. Draw student desks only through the interactive seat renderer. Use the same viewBox units for the furniture, pod centers, and desk geometry.

## Connect desks to the app

- Update `PODS`. Give each pod a stable unique string `id`, a visible `label`, numeric `row` starting at 1 nearest the board, `type`, and center `cx`, `cy`. Assign the same row to staggered pods at the same depth. Keep row order independent of the drawing’s orientation.
- Reuse `THREE_DESK_GEOM` and `FOUR_DESK_GEOM` only where they fit. The existing fallback treats every other type as three desks. For different sizes or orientations, explicitly map each type to its own geometry. Define unique numbered slots, local desk paths, chair positions and rotations, and name anchors. List preferred pair positions first. Keep IDs stable across shuffles and pod-size changes.
- Keep seat counts and limits derived from `pod.seats` and `SEATS`. Update any fixed text, SVG accessible labels, sample-class counts, examples, tests, and screenshots affected by the new plan. Preserve import, swaps, locks, CSV export, print, and projector view.
- If seat IDs change meaning or disappear, use a new layout-specific storage key or migrate compatible records. Leave previous saved data intact. Never silently reuse an old seat ID for a different desk.

## Verify before handing off

Use fictional students. Count physical seats and compare each mode’s capacity with the sum of each pod’s desk count capped at the selected size. Check a roster one larger than the front row, an odd number in Pairs, a locked back seat, and a roster one over capacity. Verify assignments are unique and overflow stays visible.

Inspect the chart at desktop and tablet widths, in projector view, and in print preview. Click a desk near each edge, swap two names, then lock and reshuffle. Confirm that the intended desks respond and the labels stay aligned. Report the final capacities, any assumptions about the layout, and any checks you could not run.
