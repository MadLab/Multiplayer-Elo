# Multiplayer Elo specification

Each entrant has a finite Elo rating and a positive integer finishing place. Smaller places finish ahead. Equal places are ties. Ratings in a field share one scale. The caller supplies the current ratings and decides how to initialize or persist them. The RaceRank Lab benchmark initializes new racers at 1500.

For a field of $n$ entrants and a nonnegative step size $K$, compute each unordered pairing once using the ratings from before the event. With entrants $i$ and $j$, the expected score of $i$ is

$$
E_{ij} = \frac{1}{1 + 10^{(R_j-R_i)/400}}.
$$

Set $S_{ij}$ to 1 for a better place, 0 for a worse place, or ½ for a tie. Add the following change to $i$ and subtract it from $j$.

$$
\Delta_{ij} = \frac{K}{\sqrt{n-1}}\left(S_{ij}-E_{ij}\right).
$$

Sum the changes for each entrant and add them to the input ratings together. Return the ratings in input order. A field with zero or one entrant has no pairings. The default step size is 32. The updates conserve the sum of ratings, up to floating-point roundoff.

The square-root adjustment lets a larger field carry more weight per entrant. Each entrant has $n-1$ opponents, so the total nominal update weight is $K\sqrt{n-1}$. When $n=2$, the pair weight is $K$.

## Prior work

- Arpad E. Elo, *The Rating of Chessplayers, Past and Present*, 1978, describes the rating system this implementation builds on.
- Danny Cunningham's MultiElo describes an all-pairs extension of Elo with a different field adjustment. [MultiElo specification](https://github.com/djcunningham0/multielo#extension-to-multiplayer)
- Andrytsuliak and Martyniuk describe a family of partial normalizations using a configurable power of $n-1$. The square-root field adjustment corresponds to an exponent of ½. [Generalization of the Elo system for interactions between many players](https://doi.org/10.31861/bmj2025.02.14)

MadLab extracted this implementation from the original field-weighted Elo benchmark in RaceRank Lab. [Original benchmark code](https://github.com/MadLab/RaceRank-Lab/blob/3afc0d6/lib/models.js#L29-L54)
