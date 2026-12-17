# Multiplayer Elo

A field-weighted Elo rating library for races and other ranked multiplayer events. Rate a whole finishing order in one update, including ties.

[npm package](https://www.npmjs.com/package/@madlab/multiplayer-elo) · [Changelog](https://github.com/MadLab/Multiplayer-Elo/blob/main/CHANGELOG.md)

```sh
npm install @madlab/multiplayer-elo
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

The winner gains about 22.63 points. Each runner-up loses about 11.31 points to the winner. Their tie costs neither of them points because they started with equal ratings.

`rate` returns one rating per entrant in input order. Each entrant supplies a current rating and a positive integer place. Equal places count as ties. Use the same rating scale across the field. The default `k` is 32. With two competitors, the update is ordinary Elo.

The [math specification](spec.md) describes how the field weight works and cites the prior work. The [test vectors](test/vectors.json) are shared inputs and outputs for language ports. Run `npm test` on Node 20 or newer.

## Related projects

- [RaceRank Lab](https://madlab.github.io/RaceRank-Lab/) uses this library for its field-weighted Elo benchmark.
- [RaceRank](https://github.com/MadLab/RaceRank) tracks how certain a rating is as well as how strong the racer is.
- [SpringRank](https://github.com/MadLab/springrank-js) fits scores to a network of wins and losses.

---

JavaScript implementation by [Robert Gentel](https://madlab.com/is/robertgentel) with support from [MadLab](https://madlab.com). [Apache 2.0](LICENSE)
