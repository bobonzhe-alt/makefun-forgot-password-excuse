// Joke mechanics: a specific, physical memory (night bus, one hand on the
// rail, shopping trapped between the knees) makes the excuse feel true,
// then the punchline shifts blame from the speaker to the road itself —
// the password was not chosen so much as typed by potholes, so of course
// it cannot be reproduced calmly at a login screen.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Again? I changed it last Tuesday on the 47 night bus, one hand on the rail, shopping between my knees — half was typed by potholes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
