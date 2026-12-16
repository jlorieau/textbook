# Skill tree icons: prompts

Made with Antigravity (Gemini image generation), as 3×3 sprite sheets, then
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

## Sheet C (output: sheet_c)

Two skills, several designs each; cells 1 and 5 are the ones used. Cells 1 to 4 are for the
Legendre transform (a tangent line and its intercept), 5 to 9 for the fundamental equation (heat and
work changing one store of energy).

1. Thick white L-shaped axes, a thick blue U-shaped curve, and a thick straight yellow line touching the bottom right of the curve and running down to the left until it hits the vertical axis, with a big red ball where it hits the axis.
2. A thick blue bowl-shaped curve wrapped by five thick straight yellow lines that each touch it, like a curve made out of its tangent lines.
3. A thick orange curve on the left and a thick green curve on the right, with two curved white arrows between them forming a swap loop.
4. A brown wooden ramp leaning against a tall white post, with a big red ball on the post at the exact spot where the ramp meets it.
5. A glowing yellow cube in the middle, an orange flame touching its left side and a grey metal piston pushing on its right side.
6. A golden balance scale with an orange flame on the left pan and a grey metal gear on the right pan.
7. A closed wooden treasure chest with a yellow lightning bolt on its front, an orange flame on its left and a grey gear on its right.
8. An orange flame and a grey metal gear joined side by side by a thick golden ring around both.
9. A grey stone foundation block carrying two short pillars, one orange with a flame on top and one blue with a grey piston on top.
