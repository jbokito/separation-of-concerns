// multiplication_table.ts

// Berechnet die Multiplikationsmatrix
export function calculateMultiplicationMatrix(numbers: number[]): number[][] {
  return numbers.map(row => numbers.map(col => row * col));
}

// Berechnet die benötigte Spaltenbreite für die Darstellung
export function calculateColumnWidth(numbers: number[]): number {
  const biggest = Math.max(...numbers);
  const biggestResult = biggest * biggest;
  return biggestResult.toString().length + 1; // +1 für zusätzlichen Abstand
}

// Formatiert die Multiplikationstabelle als Array von Strings
export function formatMultiplicationTable(numbers: number[]): string[] {
  const matrix = calculateMultiplicationMatrix(numbers);
  const width = calculateColumnWidth(numbers);
  const rows: string[] = [];

  // Titelzeile
  let titleRow = "*".padStart(width) + " ||";
  for (const n of numbers) {
    titleRow += n.toString().padStart(width) + " |";
  }
  rows.push(titleRow);

  // Trennlinie
  rows.push("=".repeat(titleRow.length));

  // Datenzeilen
  for (let i = 0; i < numbers.length; i++) {
    let row = numbers[i].toString().padStart(width) + " ||";
    for (let j = 0; j < numbers.length; j++) {
      row += matrix[i][j].toString().padStart(width) + " |";
    }
    rows.push(row);
  }

  return rows;
}

// Ausgabe der Tabelle
export function printMultiplicationTable(numbers: number[]): void {
  const rows = formatMultiplicationTable(numbers);
  rows.forEach(row => console.log(row));
}
