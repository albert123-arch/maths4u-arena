import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {multiplier8Deck} from "@/lib/public-s8-using-a-multiplier-deck";

export const metadata:Metadata={
  title:multiplier8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Convert percentage changes to multipliers. Compare offers, examine four intervals, read tank levels and model future changes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={multiplier8Deck}/>;
}
