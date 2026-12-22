import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {similarDeck} from "@/lib/public-similar-deck";

export const metadata:Metadata={
  title:similarDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Match corresponding sides, justify similar triangles and calculate inaccessible lengths with adjustable diagrams.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={similarDeck}/>;
}
