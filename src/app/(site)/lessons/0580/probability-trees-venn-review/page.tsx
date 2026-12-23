import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {treesReviewDeck} from "@/lib/public-probability-trees-venn-review-deck";

export const metadata:Metadata={
  title:treesReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Compare probability trees, grids and set diagrams in a mixed review with three draws and reverse conditions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={treesReviewDeck}/>;
}
