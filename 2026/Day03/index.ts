import fs from "fs";
import path from "path";

function SquareCount(): number {
  const inputMap = fs.readFileSync(path.join(import.meta.dirname, "input"), "utf-8").trim().split("\n");
  const tree = "#";
  let totalNoOfSquare: number = 0;

  for (let row = 0; row < inputMap.length; row++) {
    for (let col = 0; col < inputMap[0].length; col++) {
      if (inputMap[row][col] !== tree) continue;

      const maxSide = Math.min(inputMap.length - 1 - row, inputMap[0].length - 1 - col);

      for (let s = 1; s <= maxSide; s++) {
        if (inputMap[row][col + s] === tree &&
          inputMap[row + s][col] === tree &&
          inputMap[row + s][col + s] === tree
        ) {
          totalNoOfSquare++;
        }
      }
    }
  }

  return totalNoOfSquare;

}
console.log(SquareCount());
