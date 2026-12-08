import fs from "fs";
import path from "path";

function findTotalDis(): number {
  const inputProg = fs.readFileSync(path.join(import.meta.dirname, "input"), "utf-8").trim();
  const cycle = ['r', 'o', 'y', 'g', 'b', 'v'];

  let totalDistance: number = 0;
  let robotPosi: number = cycle.indexOf('r');

  for (let item of inputProg) {
    const target = cycle.indexOf(item);
    if (target === -1) continue;

    const distance = ((target - robotPosi + cycle.length) % cycle.length) || cycle.length;
    totalDistance += distance;
    robotPosi = target;
  }

  return totalDistance;
}
console.log(findTotalDis());
