![make.fun badge](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)

# Rubik's Cube Solver

A fast, deterministic 3x3x3 Rubik's Cube solver in a single TypeScript file, built for make.fun's "Build the best Rubik's Cube solver, 29 November 2026" bounty ($175 in USDC).

## What it does

`main.ts` reads 10 scrambled cubes from `/input/i001..i010/cube.txt` (54-letter facelet strings in Kociemba order) and writes a solving move string for each to `/output/<id>/solution.txt`, in one run of at most 60 seconds for the whole set. Solutions are as short as possible in the half-turn metric (U, U2 and U' each count one move).

## Method

A from-scratch Kociemba two-phase search:

- The 18 face turns are derived from 3D geometry (each facelet carries a position and a normal; a turn rotates its layer by ±90°), and the cubie move tables follow by applying those turns to the solved cube.
- Phase 1 reaches the subgroup G1 (all edges and corners oriented, middle-slice edges inside the middle slice) with IDA*, guided by combined pruning tables (flip, slice) and (twist, slice).
- Phase 2 solves inside G1 with IDA* over the ten phase-2 moves, guided by combined pruning tables (corner permutation, slice permutation) and (edge permutation, slice permutation).
- All pruning tables are computed by breadth-first search at startup. The search budget is counted in nodes, never in wall-clock time, so two runs on the same set write exactly the same bytes.
- Every cube first gets a guaranteed solution, then the remaining node budget is spent trying to shorten it (more phase-1 leaves, one deeper phase-1 depth).

## Run

```sh
node main.ts
```

Node 22, no dependencies, no network, no environment or clock reads. Input is read from `/input`, answers are written to `/output`.

## Licence

MIT — see [LICENSE](LICENSE).
