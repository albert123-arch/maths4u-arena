import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fix9Deck} from "@/lib/public-s9-bearings-and-distances-deck";

export const metadata:Metadata={
  title:fix9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Measure bearings clockwise from north, read a scale bar and locate a beacon using two sightings.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fix9Deck}/>;
}
