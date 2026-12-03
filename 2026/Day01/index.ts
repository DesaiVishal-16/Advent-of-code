import fs from "fs";
import path from "path";


function MultiplyOcc(): number {
  const input = fs.readFileSync(path.join(import.meta.dirname, "input.txt"), "utf-8");
  const inputArr = input.split("\n");

  const hash = new Map();

  for (let num of inputArr) {
    hash.set(num, (hash.get(num) ?? 0) + 1);
  }
  const top3 = [...hash.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);

  const result = top3[0][0] * top3[1][0] * top3[2][0];

  return result;
}
console.log(MultiplyOcc());
