import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {treeOutcomesDeck} from "@/lib/public-using-tree-diagrams-to-show-outcomes-deck";

export const metadata:Metadata={
  title:treeOutcomesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Build ordered outcomes on interactive trees, grids and Venn diagrams. Compare colour paths with individual counter pairs and test experimental estimates.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={treeOutcomesDeck}/>;
}
