import { expect } from "@std/expect";
import {
  calculateMultiplicationMatrix,
  formatMultiplicationTable,
} from "./multiplication_table.ts";

Deno.test("Multiplikationsmatrix korrekt berechnen", () => {
  const numbers = [1, 2, 3];
  const expectedMatrix = [
    [1, 2, 3],
    [2, 4, 6],
    [3, 6, 9],
  ];
  const matrix = calculateMultiplicationMatrix(numbers);
  expect(matrix).toEqual(expectedMatrix);
});

Deno.test("Multiplikationstabelle korrekt formatieren", () => {
  const numbers = [1, 2];
  const formatted = formatMultiplicationTable(numbers);

  // Prüfen, dass die Anzahl Zeilen stimmt
  expect(formatted.length).toBe(4); // 1 Titelzeile + 1 Trenner + 2 Datenzeilen

  // Prüfen, dass die erste Zeile korrekt beginnt
  expect(formatted[0].trimStart().startsWith("*")).toBe(true);

  // Prüfen, dass die Daten korrekt enthalten sind
  expect(formatted[2].includes("2")).toBe(true); // erste Datenzeile enthält 2
});
