import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {distanceUnits8Deck} from "@/lib/public-s8-converting-between-miles-and-kilometres-deck";

export const metadata:Metadata={
  title:distanceUnits8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Use paired scales, road signs, journey graphs and a map to estimate distances in miles and kilometres.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={distanceUnits8Deck}/>;
}
