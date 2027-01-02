import { contentPackage, packageTopic } from "./content-package-content";
import { scopeDiscovery, type DiscoveryData } from "./discovery-model";
import { studentSearchCourses } from "./home-role-routing";
import { practiceChapters } from "./practice-chapters";
import { igcsePaperFilter, restrictedPaperPractice } from "./square-model";
import { questionsForTopic, usesWrittenPractice } from "./square-content";

// Only navigation URLs leave the server. Reuse the approved Practice topics and
// their paper restrictions, including Extended-only and calculator questions.
function practiceLinks() {
  const links = new Map<string, { href: string; anchor: string }>();
  for (const chapter of practiceChapters) {
    const pack = contentPackage("0580-" + chapter.slug);
    for (const lesson of pack.lessons) {
      const topic = packageTopic(lesson.id);
      if (!topic || topic.packageKey !== pack.key) continue;
      const paper = igcsePaperFilter(topic) ? restrictedPaperPractice(topic)?.papers[0] ?? chapter.paper : undefined;
      const questions = questionsForTopic(topic.key).filter(q => !q.paperNumbers || paper && q.paperNumbers.includes(paper));
      if (!questions.length) continue;
      const params = new URLSearchParams({ chapter: chapter.slug, topic: lesson.key });
      if (paper && paper !== chapter.paper) params.set("paper", String(paper));
      if (questions.every(usesWrittenPractice)) params.set("mode", "written");
      links.set(topic.path, { href: "/practice?" + params, anchor: "/courses/maths4u-0580/topics/" + chapter.anchor });
    }
  }
  return links;
}

let links: ReturnType<typeof practiceLinks> | undefined;
export async function discoverySearch(data: DiscoveryData, all: boolean) {
  const selectedCourses = await studentSearchCourses(data.courses.map(c => c.slug));
  const scoped = scopeDiscovery(data, selectedCourses, all);
  const visible = new Set(scoped.items.map(i => i.href));
  const items = scoped.items.map(item => {
    if (item.kind !== "topic" || item.courseSlug !== "maths4u-0580") return item;
    const quickPractice = (links ??= practiceLinks()).get(item.href);
    return quickPractice && visible.has(quickPractice.anchor) ? { ...item, quickPractice: quickPractice.href } : item;
  });
  return { data: { ...scoped, items }, selectedCourses };
}
