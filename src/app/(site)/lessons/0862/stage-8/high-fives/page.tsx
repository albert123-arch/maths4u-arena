import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {highFives8Deck} from "@/lib/public-s8-high-fives-deck";

export const metadata:Metadata={
  title:highFives8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Investigate the higher of two fair spinner scores. Test predictions with a reproducible experiment, then prove a rule for square and rectangular grids.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={highFives8Deck}/>;
}
