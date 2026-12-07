import { mkdirSync, writeFileSync } from "node:fs";

const pitch = `Choir of Crows
You conduct a choir of crows who only sing the songs they steal from open windows.
You cue a crow, harmonize a stolen chorus, and shoo the cat before it eats your soprano.
Every dawn the crows steal new songs from new windows, new rival choirs challenge you, and your best performances get stolen back by the crows themselves.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
