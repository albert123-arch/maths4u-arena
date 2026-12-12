// Only routing information is shared with the browser. The forms stay on the server.
export const assessmentChapters=[
  {"packageKey":"0606-series","anchor":"addmaths-0606-series-pascal-binomial","version":"1.1.0","title":"Series"},
  {"packageKey":"0606-differentiation-1","anchor":"addmaths-0606-d1-gradient","version":"1.1.0","title":"Calculus: Differentiation 1"},
  {"packageKey":"0606-differentiation-2","anchor":"addmaths-0606-d2-exponential","version":"1.1.0","title":"Calculus: Differentiation 2"},
  {"packageKey":"0606-integration","anchor":"addmaths-0606-int-reverse","version":"1.1.0","title":"Calculus: Integration"},
  {"packageKey":"0606-kinematics","anchor":"addmaths-0606-kinematic-derivatives","version":"1.1.0","title":"Kinematics"},
] as const;

export function assessmentChapter(id:string,version:string) {
  return assessmentChapters.find(chapter=>chapter.anchor===id && chapter.version===version);
}
