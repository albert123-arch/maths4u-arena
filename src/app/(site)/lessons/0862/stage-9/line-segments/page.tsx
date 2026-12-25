import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {segments9Deck} from "@/lib/public-s9-line-segments-deck";

export const metadata:Metadata={
  title:segments9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Divide line segments in a ratio, recover endpoints, explore a symmetric kite and investigate the corners of shrinking squares.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={segments9Deck}/>;
}
