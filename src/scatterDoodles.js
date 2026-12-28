import { doodles } from "./doodles";

const names = Object.keys(doodles);

const CLEAR = 98; // px beside the page's text that always stay empty
const RAGGED = 80; // px after that where only some spots are used
const DOODLE_RADIUS = 22; // px, at size 1

// From big to small: the big ones need a free spot the most. "per" is how many
// there are in every 1000 px of height, on a side with 260 px to fill.
const sizes = [
  { per: 3, smallest: 1.25, biggest: 1.75 },
  { per: 12, smallest: 0.8, biggest: 1.15 },
  { per: 38, smallest: 0.44, biggest: 0.74 },
];

// Like Math.random, but the same seed always gives the same numbers. That way
// the scribbles don't move between visits.
function createRandom(seed) {
  let value = seed;

  return (from, to) => {
    value = (value * 16807) % 2147483647;
    return from + (value / 2147483647) * (to - from);
  };
}

// Finds a place for the words and doodles on one side of the page. Every x is
// the distance from the page's text. Spots are picked at random, and one that is
// already taken is skipped, so nothing overlaps.
export function scatterDoodles({ width, height, words, seed }) {
  const random = createRandom(seed);
  const amount = (height / 1000) * ((width - CLEAR) / 260);
  const taken = []; // circles: { x, y, radius }
  const items = [];

  const isFree = (x, y, radius) =>
    taken.every(
      (spot) => Math.hypot(spot.x - x, spot.y - y) > spot.radius + radius,
    );

  // The closer to the text, the more often it tries again. That makes the edge
  // ragged instead of straight.
  const randomX = () => {
    let x;
    do x = random(CLEAR, width);
    while (random(0, RAGGED) > x - CLEAR);
    return x;
  };

  // Patches that stay empty, so it isn't equally full everywhere.
  for (let i = 0; i < 4 * amount; i++) {
    taken.push({ x: randomX(), y: random(0, height), radius: random(26, 58) });
  }

  // The words are spread over the page from top to bottom. The last part of the
  // height only shows while a project is open, so they stay out of it.
  const wordArea = (height * 0.8) / words.length;

  words.forEach((word, index) => {
    for (let tries = 0; tries < 300; tries++) {
      const size = random(26, 46);
      const turn = random(-32, 32);
      const x = randomX();
      const y = random(index, index + 1) * wordArea;

      // A row of circles that covers the word.
      const length = word.length * size * 0.36;
      const angle = (turn * Math.PI) / 180;
      const circles = [];
      for (let along = -length / 2; along <= length / 2 + 8; along += 16) {
        circles.push({
          x: x + along * Math.cos(angle),
          y: y + along * Math.sin(angle),
          radius: size * 0.42,
        });
      }

      const fits = circles.every(
        (circle) =>
          circle.x > CLEAR &&
          circle.x < width - 15 &&
          circle.y > 20 &&
          isFree(circle.x, circle.y, circle.radius + 5),
      );

      if (fits) {
        taken.push(...circles);
        items.push({ word, x, y, size, turn });
        return;
      }
    }
  });

  for (const { per, smallest, biggest } of sizes) {
    let left = Math.round(per * amount);

    for (let tries = 0; left > 0 && tries < 5000 * amount; tries++) {
      const size = random(smallest, biggest);
      const radius = DOODLE_RADIUS * size;
      const x = randomX();
      const y = random(10, height);

      if (x + radius > width) continue; // would be cut off by the screen's edge
      if (!isFree(x, y, radius + random(2, 18))) continue;

      // One of the five drawings that are the furthest from another one like it.
      const distanceToTwin = (name) =>
        Math.min(
          ...items
            .filter((item) => item.name === name)
            .map((item) => Math.hypot(item.x - x, item.y - y)),
        );
      const choices = names
        .map((name) => ({ name, distance: distanceToTwin(name) }))
        .sort((a, b) => (a.distance < b.distance ? 1 : -1));
      const { name } = choices[Math.floor(random(0, 5))];

      taken.push({ x, y, radius });
      items.push({ name, x, y, size, turn: random(-50, 50) });
      left--;
    }
  }

  return items;
}
