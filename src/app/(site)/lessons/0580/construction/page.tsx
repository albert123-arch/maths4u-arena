import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {constructionDeck} from "@/lib/public-construction-deck";

export const metadata:Metadata={
  title:constructionDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Use ruler readings and compass arcs to transfer distances and construct triangles, rhombuses and perpendicular bisectors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={constructionDeck}/>;
}
