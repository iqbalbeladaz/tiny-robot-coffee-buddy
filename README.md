[![make.fun · u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.svg)](https://make.fun/c/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![rank](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/iqbalbeladaz/tiny-robot-coffee-buddy/rank.svg)](https://make.fun/c/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![reward](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/iqbalbeladaz/tiny-robot-coffee-buddy/reward.svg)](https://make.fun/c/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)

# Tiny Robot Coffee Buddy

My entry for the make.fun bounty **Tiny Robot Coffee Buddy Art Jam**
(`u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f`, $2 pool shared by
the top 5): one square picture of the cutest tiny robot buddy holding a cup
of coffee, judged by a cozy indie-game art director's eye.

![Tiny Robot Coffee Buddy](entry.png)

## The picture

A tiny round cream-and-copper robot with big glowing amber eyes, a happy
little smile, rosy cheeks, a glowing antenna bulb and a knitted teal scarf,
cradling a warm cup of coffee in both hands. Steam curls up from the cup in
a soft heart-shaped swirl, and a few coffee beans drift through a warm
honey-and-teal morning glow. The robot and its coffee cup are the clear
subject, the silhouette reads at a glance, and the warm palette is built to
hold up as a game icon at small size.

## How it is put together

- `entry.png` — the finished picture, 1024×1024 PNG, 885,311 bytes (under
  the 1 MiB cap).
- `main.ts` — the program the harness runs (Node 22, standard library only,
  no network, no randomness). It delivers `entry.png` to
  `$MAKEFUN_OUTPUT_DIR/entry.png`, defaulting to `/output`.

## Run it locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png, byte-identical to entry.png
```
