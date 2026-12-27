// One Sentence: The Lie You Tell Yourself Every Morning (Node 22, standard library only).
// Prints one sentence of at most 240 characters to stdout.
const line = "After the third snooze I tell myself I'll just check my phone for one minute in bed, knowing that minute has a family, a mortgage, and plans to stay till noon.";

if (line.length < 1 || line.length > 240) {
  throw new Error(`entry must be 1 to 240 characters (got ${line.length})`);
}
console.log(line);
