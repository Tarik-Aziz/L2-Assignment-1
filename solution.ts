// Problem 1: 
function filterEvenNumbers(numbers: number[]): number[] {
  const result: number[] = [];
  for (const n of numbers) {
    if (n % 2 === 0) result.push(n);
  }
  return result;
}

// Problem 2: 
function reverseString(str: string): string {
  return str.split("").reverse().join("");
}

// Problem 3: Union Type & Type Guard
type StringOrNumber = string | number;

function checkType(value: StringOrNumber): "String" | "Number" {
  if (typeof value === "string") return "String";
  return "Number";
}


// Problem 4: Generic getProperty
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Problem 5: Book Interface & toggleReadStatus
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return { ...book, isRead: true };
}