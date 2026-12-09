# Skill tree icons: prompts

Made with Antigravity (Gemini image generation), two 3×3 sprite sheets, then
sliced and snapped to a 40×40 pixel grid by `slice_icons.py` into
`public/skills/<skill-id>.png`.

Run from this folder:

    agy -p "<prompt>" --model gemini-4-neon-medium --print-timeout 480s

## Shared style

Use the image-generator subagent to create one square image and save it as {output}.png in this
folder. It is a sprite sheet for a retro video game: a strict 3 by 3 grid of nine separate icons,
each icon centered in its own equal square cell, cells evenly spaced, with nothing crossing a cell
border. Style: authentic 8-bit pixel art as if drawn on a 32×32 pixel grid, big chunky square
pixels, a thick 1-pixel dark outline around each object, flat colors with at most 2 shades per
color, no gradients, no anti-aliasing, no glow, no drop shadows. The whole background, inside and
between cells, is one flat solid magenta (#FF00FF), with no grid lines drawn. No text, letters,
numbers or symbols anywhere. Bright, readable colors on a dark outline, like item icons in a
classic console RPG. Cells, left to right, top to bottom:

## Sheet A (output: sheet_a)

1. A small line graph: white axes with an orange curve rising and bending over.
2. A smooth blue curve with a short yellow straight line touching it at one point, and the area under the curve shaded light blue.
3. A white circle with a purple arrow from its center to its rim and a small yellow arc marking the angle.
4. A green wavy 3D surface patch with one red straight slice line running across it.
5. A grey metal ball hanging from a coiled silver spring attached to a brown ceiling beam.
6. A round target made of light blue rings and straight spokes, like a polar grid.
7. A grey piston pushing down into a cylinder of pale blue gas, with a small red arrow pointing down.
8. A green mountain with a white flag on top, one straight dotted path and one zigzag dotted path climbing to the flag.
9. A dark green steam engine with a big wheel and a puff of white steam.

## Sheet B (output: sheet_b)

1. A glass round-bottom flask with orange liquid over a small blue flame.
2. A melting ice cube in a puddle, with small red wavy heat lines above it.
3. A staircase of three orange blocks climbing up and to the right.
4. A red thermometer with a white bulb outline and red liquid half way up.
5. A green crystal battery with a yellow lightning bolt beside it.
6. A thermometer next to a small flask, the flask liquid half orange.
7. Two white dice showing different faces, tumbling.
8. A molecule of three colored balls joined by short springs, with small motion lines.
9. A gold five-pointed star medal with a red ribbon.
