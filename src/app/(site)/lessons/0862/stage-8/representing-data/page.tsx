import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {dataDisplays8Deck} from "@/lib/public-s8-representing-data-deck";

export const metadata:Metadata={
  title:dataDisplays8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Choose a chart for a purpose, compare counts and shares and explore twenty pairs of measurements in diagrams and tables.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={dataDisplays8Deck}/>;
}
