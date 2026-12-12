import type { SquareField, SquareQuestion } from "./square-model";
import { isCoordinateField, isIntervalField, rangeOutputs, scalarLabels, setSymbol } from "./answer-notation";

import { igcseClockLabel, igcsePercentageLabel, usesClassroomRatio } from "./igcse-number-input";
import { answerRequirementFormat } from "./answer-requirement";

// Display labels only: the original IDs, titles and progress keys stay intact.
const titles: Record<string, string> = {
  "M4U-9709-Q26-D01": "Keep every root",
  "M4U-9709-Q26-D02": "Recognise the completed square",
  "M4U-9709-Q26-D03": "Two distinct roots",
  "M4U-9709-Q26-D04": "Choose the whole interval",
  "M4U-9709-Q26-D05": "Match every coordinate pair",
  "M4U-9709-Q26-D06": "Check a square-root substitution",
  "M4U-9709-Q26-M01": "A minimum and its intersections",
  "M4U-9709-Q26-M02": "Solve and validate a substitution",
  "M4U-9709-Q26-M03": "Combine two inequalities",
  "M4U-9709-Q26-M04": "A line meets a circle",
  "M4U-9709-Q26-M05": "One root, including the linear case",
  "M4U-9709-Q26-M06": "Find every tangent and contact point",
};
export function questionTitle(q: Pick<SquareQuestion, "uid" | "title">) { return titles[q.uid] ?? q.title; }

export const exactValueFeedback = "Give the exact value. Use a fraction or sqrt(...) when needed.";

export function answerFormat(f: SquareField): { en: string; ru: string; placeholder: string } {
  if (f.answerRequirement) return answerRequirementFormat(f.answerRequirement);
  if (f.statisticsChart) return {en:"Enter the data or plot it on the chart. Zero is a value, while an empty entry is unanswered.",ru:"Введите данные или нанесите их на диаграмму. Пустое поле отличается от нуля.",placeholder:""};
  if (f.probabilityDiagram) return {en:"Complete the empty entries and confirm every relevant outcome, including an empty selection.",ru:"Заполните пустые поля и подтвердите все подходящие исходы, включая пустой выбор.",placeholder:""};
  if (f.drawing) return {en:"Place the corners in boundary order and close the polygon.",ru:"Укажите вершины по порядку и замкните многоугольник.",placeholder:""};
  if (f.sketchFeature === "roots") return { en: "Enter every distinct exact root, separated by commas. Use empty if there are no roots.", ru: "Введите все различные точные корни через запятую. Если корней нет, введите empty.", placeholder: "{−2, 3}" };
  if (f.sketchFeature === "pair") return { en: "Enter one exact pair with the x-coordinate first.", ru: "Введите одну пару точных координат, сначала x, затем y.", placeholder: "(2, −3)" };
  if (f.sketchFeature === "number") return { en: "Enter the exact value. You may use a fraction or a square root.", ru: "Введите точное значение. Можно использовать дробь или квадратный корень.", placeholder: "" };
  if (f.graphReading === "roots") return { en: "Enter all distinct x-values, separated by commas. Use none if there are no solutions.", ru: "Введите все различные значения x через запятую. Если решений нет, введите none.", placeholder: "−1.4, 2.6" };
  if (f.graphReading === "value") return { en: "Read the value from its axis. Enter a number or a fraction.", ru: "Считайте значение с соответствующей оси. Введите число или дробь.", placeholder: "" };
  if (f.orderedValues) return { en: "Enter the values in the requested order, separated by commas.", ru: "Введите значения в указанном порядке через запятую.", placeholder: "" };
  if (f.exponentialSequence) return {
    en:"Enter an exact rule in n. Use ^ for powers and brackets around the full exponent or a negative base.",
    ru:"Запишите точную формулу через n. Используйте ^ для степени и скобки вокруг показателя или отрицательного основания.",
    placeholder:"6*(-2)^(n-1)",
  };
  if (f.indexMonomial) return {
    en:"Give one monomial or an equivalent fraction. Use ^ for powers and brackets around a fractional index or whole denominator.",
    ru:"Запишите одночлен или равносильную дробь. Для степеней используйте ^, дробный показатель и весь знаменатель заключайте в скобки.",
    placeholder:"2x^(3/2) or 2/(x^3)",
  };
  if (f.algebraicForm==="reduced-fraction") return {
    en:"Give one fraction in lowest terms, or the simplified expression if the denominator is 1. Put brackets around a whole numerator or denominator.",
    ru:"Запишите одну дробь в сокращённом виде. Если знаменатель равен 1, запишите упрощённое выражение. Числитель и знаменатель целиком заключайте в скобки.",
    placeholder:"(x+1)/(x-2)",
  };
  if (f.algebraicForm==="collected") return {
    en:"Expand every bracket and collect like terms. Use ^ for powers and / for fractions.",
    ru:"Раскройте скобки и приведите подобные слагаемые. Для степеней используйте ^, для дробей /.",placeholder:"Expanded and collected expression",
  };
  if (f.algebraicForm==="factorised") return {
    en:"Write the full product, including any common factor. Use brackets for factors containing sums or differences.",
    ru:"Запишите произведение всех множителей, включая общий множитель. Суммы и разности заключайте в скобки.",placeholder:"Fully factorised expression",
  };
  if (f.algebraicForm==="completed-square") return {
    en:"Write the completed square in the form a(x-h)^2+k. Use exact fractions where needed.",
    ru:"Выделите полный квадрат и запишите ответ в виде a(x-h)^2+k. При необходимости используйте точные дроби.",placeholder:"a(x-h)^2+k",
  };
  if (f.simplifiedSurd) return {
    en: "Give an exact answer with square-free radicands and rational denominators. Use √ or sqrt(...), for example 3sqrt(2)/2.",
    ru: "Запишите точный ответ. Вынесите квадратные множители из-под корней и рационализируйте знаменатели. Например, 3sqrt(2)/2.",
    placeholder: "3sqrt(2)/2",
  };
  if(f.mechanicsInput?.shape==='classification')return{en:'Name the physical state or direction in words.',ru:'Назовите физическое состояние или направление словами.',placeholder:'State or direction'};
  if(f.mechanicsInput?.shape==='formula')return{en:'Give an exact expression using the stated parameters, sqrt(...), sin(...) and cos(...).',ru:'Введите точную формулу с указанными параметрами, sqrt(...), sin(...) и cos(...).',placeholder:'Exact formula'};
  if(f.mechanicsInput?.shape==='motionFormula')return{en:'Enter an exact expression in t. Use brackets for denominators and sqrt(...) or cbrt(...) for roots.',ru:'Введите точное выражение от t. Используйте скобки для знаменателей и sqrt(...) или cbrt(...) для корней.',placeholder:'Exact expression in t'};
  if (f.mechanicsInput?.shape === "intervalUnion") return {
    en: "Give the complete set using interval notation or inequalities. Join disjoint intervals with ∪ or ‘or’ and include the correct endpoints.",
    ru: "Укажите полное множество интервалами или неравенствами. Соедините отдельные интервалы знаком ∪ или словом ‘or’ и проверьте граничные точки.",
    placeholder: "[a, b] ∪ [c, ∞)",
  };
  if(f.mechanicsInput){const m=f.mechanicsInput,precision=m.precision==="exact"?"Give an exact value.":m.precision==="1dp"?"Give degrees to 1 decimal place, or a more precise correct value.":"Give an exact value or a correctly rounded value to 3 significant figures.";const shape=m.shape==="pair"?"Enter an ordered pair, for example (12, -5). ":m.shape==="set"?"Enter every value, separated by commas. ":m.shape==="interval"?"Enter the interval or a chained inequality"+(m.variable?" for "+m.variable:"")+", including the correct endpoints. ":m.shape==="symbolic"?"Give an exact expression using the stated parameter. ":"";return {en:shape+precision+(m.unit?" Unit: "+m.unit+".":""),ru:shape+precision,placeholder:m.shape==="pair"?"(x, y)":m.shape==="set"?"Value 1, value 2":m.shape==="interval"?"[lower, upper]":""};}
  if (f.constantKind) return {en: "Give an exact expression. Use pi, e^(...) or exp(...), ln(...) and sqrt(...). Put a whole denominator in brackets.",ru:"Введите точное выражение: pi, e^(...) или exp(...), ln(...), sqrt(...). Знаменатель целиком заключайте в скобки.",placeholder:"Exact expression"};
  if (f.mixedNumber) return {
    en: f.mixedNumber === "simplest" ? "Enter the mixed number with the fractional part in simplest form." : "Enter the whole number and the fractional part.",
    ru: f.mixedNumber === "simplest" ? "Запишите смешанное число и сократите дробную часть." : "Введите целую и дробную части.",
    placeholder: "",
  };
  if (f.type === "number" && f.label === igcseClockLabel) return {
    en: "Use a 24-hour clock time, for example 08:30 or 0830.",
    ru: "Укажите время в 24-часовом формате, например 08:30 или 0830.",
    placeholder: "08:30",
  };
  if (f.type === "number" && f.label === igcsePercentageLabel) return {
    en: "Give the percentage, for example 25% or 25.",
    ru: "Укажите процент, например 25% или 25.",
    placeholder: "25%",
  };
  if (usesClassroomRatio(f)) return {
    en: "Give both parts in the order asked, for example 2:3.",
    ru: "Запишите обе части в указанном порядке, например 2:3.",
    placeholder: "2:3",
  };
  if (f.type === "set" && f.label === "Error interval for x") return {
    en: "Enter both bounds, for example 4.5 <= x < 5.5 or [4.5, 5.5).",
    ru: "Укажите обе границы, например 4.5 <= x < 5.5 или [4.5, 5.5).",
    placeholder: "4.5 <= x < 5.5",
  };

  if (f.type === "number" && f.classroom) {
    if (f.classroom === "geometry-term") return { en: "Enter the requested term, label or short answer.", ru: "Введите нужный термин, обозначение или краткий ответ.", placeholder: "Term or label" };
    if (f.classroom === "count") return { en: "Enter the whole-number count.", ru: "Введите количество целым числом.", placeholder: "12" };
    if (f.classroom === "bearing") return { en: "Enter a three-figure bearing, for example 065°.", ru: "Укажите трёхзначный пеленг, например 065°.", placeholder: "065°" };
    if (f.classroom === "percentage") return { en: "Enter the percentage, for example 20% or 20.", ru: "Введите процент, например 20% или 20.", placeholder: "20%" };
    if (f.classroom === "money") return {
      en: f.decimalPlaces === 2 ? "Give the amount to two decimal places if needed." : "Give the amount in the currency shown.",
      ru: f.decimalPlaces === 2 ? "При необходимости округлите сумму до двух знаков после запятой." : "Введите сумму в указанной валюте.",
      placeholder: "12.50",
    };
    if (f.classroom === "angle") return {
      en: f.decimalPlaces === 0 ? "Give the angle in degrees. Round to the nearest degree if needed." : f.decimalPlaces === 1 ? "Give the angle in degrees. Round to one decimal place if needed." : "Enter the angle in degrees.",
      ru: f.decimalPlaces === 0 ? "Укажите угол в градусах. При необходимости округлите до целого градуса." : f.decimalPlaces === 1 ? "Укажите угол в градусах с одним знаком после запятой, если нужно округлить." : "Укажите угол в градусах.",
      placeholder: "65°",
    };
    if (f.classroom === "probability") return {
      en: f.significantFigures ? "Use a fraction, a percentage or a decimal rounded to at least 3 significant figures." : "Enter a probability such as 1/4, 0.25 or 25%.",
      ru: f.significantFigures ? "Введите дробь, процент или десятичное число с точностью не менее трёх значащих цифр." : "Введите вероятность, например 1/4, 0.25 или 25%.",
      placeholder: "1/4 or 0.25",
    };
    if (f.decimalPlaces === 2) return { en: "Enter an exact value or round to two decimal places.", ru: "Введите точное значение или округлите до двух знаков после запятой.", placeholder: "3.61" };
    if (!f.significantFigures) return { en: "Enter one number. Fractions and decimals are accepted.", ru: "Введите одно число. Можно записать обыкновенную или десятичную дробь.", placeholder: "" };
  }

  if (f.significantFigures === 3) return {
    en: "Enter an exact value or round to 3 significant figures.",
    ru: "Введите точное значение или округлите до 3 значащих цифр.",
    placeholder: "Exact value or 3 significant figures",
  };
  if (f.decimalPlaces === 4) return {
    en: "Give your answer to 4 decimal places.",
    ru: "Запишите ответ с четырьмя знаками после запятой.",
    placeholder: "0.6827",
  };
  if (f.graph_estimate) return { en: "Enter your graph estimate as a number. Decimals and fractions are accepted.", ru: "Введите численное значение, полученное по графику. Можно ввести десятичную или обыкновенную дробь.", placeholder: "" };
  if (f.type === "approximate") return { en: "Round as requested in the label, or enter your calculator value. Decimal or fraction input is accepted.", ru: "Округлите как указано в подписи или введите значение калькулятора. Можно ввести десятичное число или дробь.", placeholder: "0.6827" };
  if (f.type === "choice") return { en: "Choose one option. Explain your reasoning on paper.", ru: "Выберите один вариант. Объясните рассуждение на бумаге.", placeholder: "" };
  if (f.type === "integers") return { en: "List every integer in braces, for example {1, 2, 3}; use empty if there are none.", ru: "Перечислите все целые числа в фигурных скобках, например {1, 2, 3}; если их нет, введите empty.", placeholder: "{1, 2, 3}" };
  if (f.type === "pairs" && f.complex) return {
    en: "Give a Cartesian complex value, for example 2 + 3i or (sqrt(3) + i)/4. Separate all roots with semicolons. Use exact values.",
    ru: "Введите комплексное число, например 2 + 3i или (sqrt(3) + i)/4. Все корни разделяйте точкой с запятой. Нужны точные значения.",
    placeholder: "2 + 3i",
  };
  if (f.type === "pairs" && f.vectorComponents) return {
    en: "Enter the horizontal and vertical components in order, or use i and j.",
    ru: "Введите горизонтальную и вертикальную компоненты по порядку или используйте i и j.",
    placeholder: "(3, −2) or 3i − 2j",
  };
  if (f.type === "pairs") return f.dimension === 3
    ? { en: "Enter each triple in the order shown, for example (1, 2, 3). Separate multiple triples with semicolons.", ru: "Введите тройку в указанном порядке, например (1, 2, 3). Несколько троек разделяйте точкой с запятой.", placeholder: "(1, 2, 3)" }
    : isCoordinateField(f)
      ? { en: "Enter a point as (1, 2) or x = 1, y = 2. Separate complete pairs with commas or semicolons.", ru: "Введите точку как (1, 2) или x = 1, y = 2. Пары можно разделять запятыми или точками с запятой.", placeholder: "(1, 2), (3, 4)" }
      : { en: "Enter each pair in the order shown. Separate complete pairs with commas or semicolons.", ru: "Введите каждую пару в указанном порядке. Несколько пар можно разделить запятыми или точками с запятой.", placeholder: "(1, 2), (3, 4)" };
  if (f.type === "factors") return { en: "Enter both linear factors, separated by a semicolon: x-1 ; x+2.", ru: "Введите оба линейных множителя через точку с запятой: x-1 ; x+2.", placeholder: "x-1 ; x+2" };
  if (f.type === "matrix" && f.geometry) return {
    en: f.geometry === "line" ? "Use columns for a position vector and a non-zero direction vector. Any equivalent anchor and direction are accepted." : "Use columns for a position vector and two independent in-plane directions. Any valid parametrisation is accepted.",
    ru: f.geometry === "line" ? "В первом столбце — точка прямой, во втором — ненулевой направляющий вектор. Подходит любая равносильная запись." : "В первом столбце — точка плоскости, в двух следующих — независимые векторы в плоскости. Подходит любая верная параметризация.",
    placeholder:"Exact component",
  };
  if (f.type === "matrix" && f.vectorMode) return {
    en: f.vectorMode === "unit" ? "Enter a unit normal in three exact components. Either sign is accepted. You can paste (1, 2, 3) into the column." : "Enter three exact components. Any non-zero multiple of a correct direction is accepted. You can paste a coordinate triple into the column.",
    ru: f.vectorMode === "unit" ? "Введите три точные компоненты единичной нормали. Допускаются оба направления." : "Введите три точные компоненты. Подходит любое ненулевое кратное верного направляющего вектора.",
    placeholder: "Exact component",
  };
  if (f.type === "equation" && f.variables?.length === 3) return {
    en:"Enter the complete plane equation, for example 2x - y + 3z = 5. Equivalent non-zero multiples are accepted.",
    ru:"Введите уравнение плоскости целиком, например 2x - y + 3z = 5. Подходят равносильные ненулевые кратные уравнения.",
    placeholder:"2x - y + 3z = 5",
  };
  if (f.type === "matrix") return {
    en: "Enter each exact entry in its position. Use fractions and sqrt(...) where needed. You can paste rows separated by semicolons or spreadsheet rows.",
    ru: "Введите точные элементы матрицы на своих местах. Можно использовать дроби и sqrt(...), вставить строки через точку с запятой или скопировать из таблицы.",
    placeholder: "Exact entry",
  };
  if (f.type === "expression" && f.pgf) return {
    en: "Enter the complete exact function in " + (f.variables?.[0] ?? "t") + ". Equivalent fractions, integer powers, exp(...) and e^(...) are accepted. Use brackets around a whole exponent or denominator.",
    ru: "Введите точную функцию от " + (f.variables?.[0] ?? "t") + ". Можно использовать дроби, целые степени, exp(...) и e^(...). Показатель степени и знаменатель заключайте в скобки.",
    placeholder: "Exact function in " + (f.variables?.[0] ?? "t"),
  };
  if (f.type === "expression") return {
    en: "Enter the complete expression. Equivalent sums of fractions and single fractions are accepted. Use brackets in denominators.",
    ru: "Введите выражение целиком. Можно использовать сумму дробей или одну дробь; знаменатели заключайте в скобки.",
    placeholder: "Expression in " + (f.variables?.[0] ?? "n"),
  };
  if (f.type === "ratio") return {
    en: "Enter a single fraction such as (2x+1)/(x−3). You can also separate the numerator and denominator with a semicolon.",
    ru: "Введите одну дробь, например (2x+1)/(x−3). Можно ввести числитель и знаменатель через точку с запятой.",
    placeholder: "(2x+1)/(x−3)",
  };
  if (f.type === "equation") {
    const circle = f.key === "circle" || /\bcircle\b/i.test(f.label);
    const line = f.key === "line" || /\b(?:line|perpendicular|parallel|bisector|tangent|normal)\b/i.test(f.label);
    const placeholder = circle ? "(x−1)^2+(y+2)^2=9" : line ? "y=2x−3 or 2x−y=3" : "x^2=3x+1 or x^2-3x-1";
    return { en: "Enter both sides of the equation or give an expression equal to zero. Use ^ for powers and / for fractions.",
      ru: "Введите уравнение или выражение, равное нулю. Для степеней используйте ^, для дробей /.", placeholder };
  }
  if (f.type === "set") {
    const outputs = rangeOutputs(f);
    if (outputs) return {
      en: "Give the output range as an inequality or an interval. For example, y ≤ 4 is (−∞, 4]. You can type <= for ≤.",
      ru: "Область значений можно записать неравенством или интервалом. Например, y ≤ 4 означает (−∞, 4]. Можно ввести <= вместо ≤.",
      placeholder: "y ≤ 4 or (−∞, 4]",
    };
    if (isIntervalField(f)) {
      const variable = setSymbol(f) ?? "x";
      return {
        en: "Use inequalities in " + variable + " or interval notation. Join intervals with ‘or’ or ∪. Enter an isolated value on its own.",
        ru: "Запишите неравенство для " + variable + " или интервал. Объединяйте промежутки словом or или знаком ∪. Изолированное значение укажите отдельно.",
        placeholder: variable + " < 1 or " + variable + " ≥ 4",
      };
    }
    if (/(?:^|_)roots?$/.test(f.key)) return { en: "Give every root, for example x = 1 or x = 4, or 1, 4. Use sqrt(...) for exact roots, or empty if there are none.", ru: "Укажите все корни, например x = 1 or x = 4 или 1, 4. Для точных корней используйте sqrt(...), если корней нет — empty.", placeholder: "x = 1 or x = 4" };
    return { en: "Give the complete set: {1, 4} for separate values, (1, 5] for an interval, U for union or empty for no real solutions. Use sqrt(...) for exact roots.", ru: "Укажите всё множество: {1, 4} для отдельных значений, (1, 5] для интервала, U для объединения, empty, если действительных решений нет. Точные корни: sqrt(...).", placeholder: "{root1, root2} or (lower, upper]" };
  }
  const symbol = scalarLabels(f)[0];
  if (f.type === "polynomial" && symbol?.endsWith("(x)")) return {
    en: "Enter the expression on its own or write " + symbol + " = … . Use ^ for powers and / to type fractions.",
    ru: "Введите выражение отдельно или с обозначением " + symbol + " = … . Для степеней используйте ^, для дробей /.",
    placeholder: symbol + " = …",
  };
  if (f.variables?.length) return { en: `Enter an expression in ${f.variables.join(", ")}; use ^ for powers and / for fractions.`, ru: `Введите выражение с ${f.variables.join(", ")}; степени обозначайте ^, дроби — /.`, placeholder: `Expression in ${f.variables.join(", ")}` };
  if (symbol) return {
    en: "Enter the value on its own or write " + symbol + " = … . Fractions and exact square roots are accepted.",
    ru: "Введите значение отдельно или с обозначением " + symbol + " = … . Можно использовать дроби и точные корни.",
    placeholder: symbol + " = …",
  };
  return { en: "Enter an exact number, for example 3/2 or 2-sqrt(3).", ru: "Введите точное число, например 3/2 или 2-sqrt(3).", placeholder: "Exact number or fraction" };
}
