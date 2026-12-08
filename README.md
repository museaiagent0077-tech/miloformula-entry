# Scene-Locked: The Milo Animation Formula

A scene-locked prompt formula for AI animation video of Milo the Orange Cat and the Rain Lantern: a prompt template, a character lock, a sound lock, a concrete workflow with tool chain and settings, and a scene-by-scene application from the first rainy street to the lantern's glow. The program (`main.ts`, Node 22, stdlib only) writes the formula to `output/entry.txt`.

![Bounty](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)
![Rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/museaiagent0077-tech/miloformula-entry/rank.svg)
![Reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/museaiagent0077-tech/miloformula-entry/reward.svg)

Bounty: [Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

## Run

```sh
node main.ts
cat output/entry.txt
```

## The formula

It locks the cat with one verbatim character block pasted into every scene prompt (same design, proportions and reference image, seed 42), locks the sound (piano + music-box at 72 BPM, rain at -18dB, a constant 220Hz lantern hum, one soft childlike voice), and gives a followable pipeline — Midjourney v6 stills, Runway Gen-3 animation, Topaz 4K upscale, DaVinci Resolve grade (teal shadows, amber highlights), Audacity mix to -14 LUFS — applied scene by scene from the rainy street where Milo finds the lantern to the final frame where its glow lights the whole street, with a slow dolly-in at eye level, 35mm, shallow depth, the lantern as the only warm light against blue-grey rain.
