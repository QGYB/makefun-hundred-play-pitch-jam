import { mkdirSync, writeFileSync } from "node:fs";

const pitch = `The Ferryman's Toll
You row the dead across a river that changes its price every crossing, and the dead always haggle.
In the first 30 seconds you take a coin from a baker, argue with a poet who pays in rhymes, and row past the toll bridge before the current turns.
Every crossing deals new passengers, new currencies — teeth, secrets, songs — and one passenger who pays with the memory of your own first crossing, if you have ferried fifty souls without losing one.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
