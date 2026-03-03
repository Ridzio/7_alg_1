import { Type } from "@google/genai";

export interface Task {
  id: string;
  category: string;
  question: string; // LaTeX string
  answer: string;
  explanation?: string;
  isAdvanced?: boolean;
}

export const TASKS: Task[] = [
  // 1. Уравнения
  {
    id: "eq-1",
    category: "Уравнения",
    question: "3x - 7 = 11",
    answer: "6",
    explanation: "3x = 11 + 7; 3x = 18; x = 6"
  },
  {
    id: "eq-2",
    category: "Уравнения",
    question: "5(2x - 1) = 3x + 14",
    answer: "19/7",
    explanation: "10x - 5 = 3x + 14; 7x = 19; x = 19/7"
  },
  // 2. Степень
  {
    id: "pow-1",
    category: "Степень с натуральным показателем",
    question: "a^3 \\cdot a^5",
    answer: "a^8",
    explanation: "При умножении степеней с одинаковым основанием показатели складываются: 3 + 5 = 8"
  },
  {
    id: "pow-2",
    category: "Степень с натуральным показателем",
    question: "\\frac{x^7}{x^3}",
    answer: "x^4",
    explanation: "При делении степеней с одинаковым основанием показатели вычитаются: 7 - 3 = 4"
  },
  // 3. Одночлены и многочлены
  {
    id: "poly-1",
    category: "Одночлены и многочлены",
    question: "4x + 7x - 3x",
    answer: "8x",
    explanation: "(4 + 7 - 3)x = 8x"
  },
  {
    id: "poly-2",
    category: "Одночлены и многочлены",
    question: "2x(3x - 5)",
    answer: "6x^2-10x",
    explanation: "2x \\cdot 3x - 2x \\cdot 5 = 6x^2 - 10x"
  },
  // 4. Формулы сокращенного умножения
  {
    id: "fsu-1",
    category: "Формулы сокращённого умножения",
    question: "(x + 4)^2",
    answer: "x^2+8x+16",
    explanation: "Квадрат суммы: a^2 + 2ab + b^2"
  },
  {
    id: "fsu-2",
    category: "Формулы сокращённого умножения",
    question: "x^2 - 16",
    answer: "(x-4)(x+4)",
    explanation: "Разность квадратов: a^2 - b^2 = (a-b)(a+b)"
  },
  // 5. Разложение на множители
  {
    id: "fact-1",
    category: "Разложение на множители",
    question: "3x^2 + 6x",
    answer: "3x(x+2)",
    isAdvanced: true,
    explanation: "Выносим общий множитель 3x за скобки."
  },
  // 6. Приведение подобных (со степенями)
  {
    id: "sim-1",
    category: "Приведение подобных слагаемых",
    question: "3x^2 + 5x - 2x^2 + 7x",
    answer: "x^2+12x",
    explanation: "(3x^2 - 2x^2) + (5x + 7x) = x^2 + 12x"
  },
  {
    id: "sim-2",
    category: "Приведение подобных слагаемых",
    question: "4a^3 - 6a + 2a^3 + 9a",
    answer: "6a^3+3a",
    explanation: "(4a^3 + 2a^3) + (-6a + 9a) = 6a^3 + 3a"
  },
  {
    id: "sim-3",
    category: "Приведение подобных слагаемых",
    question: "7m^2n - 3mn^2 + 5m^2n",
    answer: "12m^2n-3mn^2",
    isAdvanced: true,
    explanation: "(7m^2n + 5m^2n) - 3mn^2 = 12m^2n - 3mn^2"
  },
  // 7. Степень одночлена
  {
    id: "mon-1",
    category: "Степень одночлена",
    question: "(3x^2)^3",
    answer: "27x^6",
    explanation: "3^3 \\cdot (x^2)^3 = 27x^6"
  },
  {
    id: "mon-2",
    category: "Степень одночлена",
    question: "(-2a^3b)^2",
    answer: "4a^6b^2",
    explanation: "(-2)^2 \\cdot (a^3)^2 \\cdot b^2 = 4a^6b^2"
  },
  {
    id: "mon-3",
    category: "Степень одночлена",
    question: "(5m^2n^3)^2",
    answer: "25m^4n^6",
    isAdvanced: true,
    explanation: "5^2 \\cdot (m^2)^2 \\cdot (n^3)^2 = 25m^4n^6"
  },
  // 8. Уравнения с дробями
  {
    id: "frac-1",
    category: "Уравнения (умножение на число)",
    question: "\\frac{x}{4} = 7",
    answer: "28",
    explanation: "Умножаем обе части на 4: x = 7 \\cdot 4 = 28"
  },
  {
    id: "frac-2",
    category: "Уравнения (умножение на число)",
    question: "\\frac{2x}{5} = 6",
    answer: "15",
    explanation: "Умножаем на 5: 2x = 30; x = 15"
  },
  {
    id: "frac-3",
    category: "Уравнения (умножение на число)",
    question: "\\frac{3x - 2}{7} = 5",
    answer: "37/3",
    isAdvanced: true,
    explanation: "3x - 2 = 35; 3x = 37; x = 37/3"
  }
];
