import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {wafflePieDeck} from "@/lib/public-s7-pie-charts-and-waffle-diagrams-deck";

export const metadata:Metadata={
  title:wafflePieDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Use a full turn and equal cells to represent a survey, recover frequencies and check claims about different sample sizes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={wafflePieDeck}/>;
}
