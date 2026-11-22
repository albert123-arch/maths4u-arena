export const cambridge9709 = {
  syllabusCode: "9709",
  examYears: [2026, 2027],
  syllabusUrl: "https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf",
  components: {
    1: { label: "P1", name: "Pure Mathematics 1", slug: "maths4u-9709-p1" },
    2: { label: "P2", name: "Pure Mathematics 2", slug: "maths4u-9709-p2" },
    3: { label: "P3", name: "Pure Mathematics 3", slug: "maths4u-9709-p3" },
    4: { label: "M1", name: "Mechanics", slug: "maths4u-9709-m1" },
    5: { label: "S1", name: "Probability & Statistics 1", slug: "maths4u-9709-s1" },
    6: { label: "S2", name: "Probability & Statistics 2", slug: "maths4u-9709-s2" },
  },
  routes: [
    { name: "AS Level with Mechanics", papers: [1, 4] },
    { name: "AS Level with Probability & Statistics", papers: [1, 5] },
    { name: "AS Level Pure only", papers: [1, 2], detail: "The Pure-only AS result cannot be carried forward to A Level." },
    { name: "A Level with Mechanics", papers: [1, 3, 4, 5] },
    { name: "A Level with Probability & Statistics", papers: [1, 3, 5, 6], detail: "The Paper 6 diagnostic on Arena prepares for Further Statistics.",
      preparation: "/courses/maths4u-9231-statistics#statistics-2-preparation" },
  ],
} as const;
