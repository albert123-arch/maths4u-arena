import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {similarityDeck} from "@/lib/public-similarity-deck";

export const metadata:Metadata={
  title:similarityDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Scale lengths, tile an area, turn similar solids and cut a cone. Explore 0580 similarity with original questions and worked solutions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={similarityDeck}/>;
}
