# Multiplayer Elo

A field-weighted Elo rating library for races and other ranked multiplayer events. Rate a whole finishing order in one update, including ties.

```sh
npm install --save-exact github:MadLab/Multiplayer-Elo#v0.1.0
```

```js
import { expectedScore, rate } from "@madlab/multiplayer-elo";

const field = [
  {rating: 1500, place: 1},
  {rating: 1500, place: 2},
  {rating: 1500, place: 2},
];

console.log(expectedScore(1500, 1500)); // 0.5
console.log(rate(field, {k: 32})); // approximately [1522.6274, 1488.6863, 1488.6863]
```

`rate` returns one rating per entrant in input order. Each entrant supplies a current rating and a positive integer place. Equal places count as ties. Use the same rating scale across the field. The default `k` is 32. With two competitors, the update is ordinary Elo.

The [math specification](spec.md) describes how the field weight works and cites the prior work. The [test vectors](test/vectors.json) are shared inputs and outputs for language ports. Run `npm test` on Node 20 or newer.

RaceRank Lab uses this implementation for its field-weighted Elo benchmark. [RaceRank Lab](https://madlab.github.io/RaceRank-Lab/)

Apache 2.0. [MadLab](https://madlab.com/)
