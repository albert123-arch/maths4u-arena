import type { AuthoredCheck, AuthoredLesson } from "./authored-study";
import type { StudyCheck } from "./study-lesson-model";
import { bandLabel, bands, changedTimes, counts, investigation, later, laterChange, puzzleId, puzzlePath,
  summary, teams, times, weekTable } from "./stage7-puzzle-data";

type Part = Extract<StudyCheck["workspace"], {kind:"puzzle"}>["part"];
const number = (key: string, label: string, value: number) => ({
  key, label, type: "number", expected: String(value), answer_requirement: { kind: "exact-value" as const },
});
const choice = (key: string, label: string, options: string[], expected: string) => ({
  key, label, type: "choice", expected,
  options: Object.fromEntries(options.map((text,i) => [String.fromCharCode(65+i),text])),
});
function task(part: Part, title: string, prompt: string, fields: ReturnType<typeof number | typeof choice>[],
  hint: string, solution: string): AuthoredCheck {
  return { kind: "check", id: "s7-puzzle-" + part, title, workspace: { kind:"puzzle", part },
    prompt: "<p>" + prompt + "</p>", fields, hint: "<p>" + hint + "</p>", solution: "<p>" + solution + "</p>" };
}
const frequencies = teams.flatMap(team => counts(times[team]).map((n,i) =>
  number(team+i, "Team " + team + ", " + bandLabel(bands[i]) + " seconds", n)));
function measures(team: string, data: number[]) {
  const stats = summary(data);
  return [number(team+"mean", "Mean for " + team + " (s)", stats.mean),
    number(team+"median", "Median for " + team + " (s)", stats.median),
    number(team+"range", "Range for " + team + " (s)", stats.range)];
}
const original = summary(later), revised = summary(laterChange);

const steps: AuthoredCheck[][] = [
  [task("plan", "Which team will usually finish faster?",
    "Two fictional teams each have ten players. Everyone solves the same puzzle once. A shorter time means a faster finish. Make a prediction before you look at any times.",
    [choice("method","How would you choose six players from each team for a fair comparison?",
      ["Take the first six to finish.", "Draw six different names at random from each team.", "Ask the six most confident players."],"B"),
    choice("record","Which record lets you compare the two teams?",
      ["Team and time to the nearest second for each player", "One total time for all players", "Only the name of the winner"],"A")],
    "Could every player be selected, even someone who takes longer?",
    "Draw names before the start. Record one time in seconds and a team for each player. A larger sample can still be biased if you only pick early finishers.")],
  [task("table", "Where does each time belong?",
    "Here are the six random picks from each team. Record how many players fall in each time band. Include both ends of every band. Enter 0 for an empty group.",
    frequencies, "Cross off each time on paper as you count it. A time of 25 seconds starts a new group.",
    "In order from 20–24 to 35–39 seconds, A has 2, 3, 0, 1 and B has 1, 4, 1, 0. Each row totals six. The four columns together account for twelve players.")],
  [task("chart", "Show the two teams together",
    "Use the original times. Choose a chart that helps you compare how many players are in each band. Choose a scale or key, then build it. Explain your choice to a partner.",
    frequencies, "Count the observations in each band. Compare the two teams on the same scale.",
    "Read the pairs from left to right. The counts for A and B are 2 and 1, 3 and 4, 0 and 1, then 1 and 0. The tallest group is Team B at 25–29 seconds.")],
  [task("scale", "Does one time really look twice as long?",
    "A poster compares the slowest finish on each team. Jo says A took twice as long as B. Check the poster against the individual times. Fix the scale, then explain the problem.",
    [number("axis","Bar scale start (s)",0), number("gap","Difference between the two slowest times (s)",5),
      choice("claim","What is wrong with Jo’s claim?",["The bars start above zero, exaggerating the difference.",
        "The two teams have different sample sizes.", "A time of 35 seconds is twice 30 seconds."],"A")],
    "Check the value at the bottom of the poster. Compare the labels, not just the bar lengths.",
    "The bars start at 25 s. The visible lengths represent 10 s and 5 s, but the actual times are 35 s and 30 s. The difference is 5 s. A zero baseline shows their relative sizes fairly.")],
  [
    task("compare", "What counts as a typical finish?",
      "On paper, put each team’s times in order. Find both middle times in each row. Calculate the three statistics, then choose what you mean by ‘usually faster’. Give evidence before you check.",
      teams.flatMap(team => measures(team,times[team])),
      "For six times, the middle pair occupies positions three and four. Spread and typical time answer different questions.",
      "A’s middle pair is 25 and 27, so its median is 26 s. B’s pair is 26 and 28, giving 27 s. Both totals are 162 s, so both means are 27 s. By the median A is faster. By the mean they tie. B is more consistent because its range is 6 s against 13 s."),
    task("outlier", "One result changes",
      "Keep all other times fixed. Predict what will happen to the mean, the median and the range when Team A’s 35 seconds becomes 95 seconds.",
      measures("A",changedTimes),
      "Compare the old and new totals. Did either middle position change?",
      "The extra 60 seconds raises A’s mean by 10 s to 37 s. The median stays at 26 s. The range is now 73 s. The mean favours B, while the median still favours A. B’s range is still 6 s. These samples alone cannot tell us how the whole school would perform."),
  ],
];

const week: AuthoredCheck[] = [
  task("frequency", "A different puzzle club",
    "Each player solved one puzzle. Use the frequency table to find the number of players and the median time.",
    [number("players","Number of players",weekTable.reduce((sum,row) => sum+row[1],0)),
      number("median","Median time (s)",summary(weekTable.flatMap(([t,n]) => Array<number>(n).fill(t))).median)],
    "Imagine writing each time once for every player who recorded it.",
    "Eight players took part. Positions four and five are 15 s and 19 s. Halfway between them is 17 s."),
  task("rethink", "Would you change your conclusion?",
    "A coach says the club usually finishes in under 25 seconds. One time changes from 30 to 60 seconds. Decide whether you agree before and after the change. Explain which measure you used.",
    [number("rise","Increase in the mean (s)",Math.round(revised.mean-original.mean)),
      number("median","Median after the change (s)",revised.median)],
    "Which places in the ordered list change? How many players share the change in the total?",
    "The mean rises by 5 s, from just over 23 s to just over 28 s. It crosses 25 s. The median stays at 22.5 s. A decision based on the median can stay the same. Both decisions need a reason."),
];

export function withPuzzleStudy(lesson: AuthoredLesson, step: number): AuthoredLesson {
  const final = step === 4;
  const warmup = (n: number) => "?item=" + puzzleId(4) + "-P0" + n + "-0#practice";
  return { ...lesson, sections: [...lesson.sections, {
    id: "puzzle-study", title: "8." + (step+1) + " · " + investigation[step][1],
    label: "Puzzle investigation", minutes: final ? 12 : 6, level: "core",
    intro: "<p>School puzzle challenge · Step " + (step+1) + " of 5 · Fictional data</p>",
    blocks: steps[step],
    studyLinks: [
      ...(step ? [{ title: "← 8." + step + " · " + investigation[step-1][1], href: puzzlePath(step-1) }] : []),
      final ? { title: "One week later →", href:"#puzzle-week" }
        : { title: "8." + (step+2) + " · " + investigation[step+1][1] + " →", href:puzzlePath(step+1) },
    ],
    ...(final && {practiceLinks: [{title:"Mean practice",href:warmup(1)}, {title:"Order the readings and find the median",href:warmup(2)}]}),
  }, ...(final ? [{
    id:"puzzle-week", title:"One week later", label:"Puzzle follow-up", minutes:5, level:"extension" as const,
    intro:"<p>Work independently with two new sets of results.</p>", blocks:week,
  }] : [])] };
}
