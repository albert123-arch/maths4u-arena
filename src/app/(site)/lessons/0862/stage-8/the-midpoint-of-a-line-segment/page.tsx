import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {midpointSegment8Deck} from "@/lib/public-s8-the-midpoint-of-a-line-segment-deck";

export const metadata:Metadata={
  title:midpointSegment8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Compare halfway steps and coordinate means. Locate triangle midpoints, test a pair of diagonals and recover missing endpoints on a grid.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={midpointSegment8Deck}/>;
}
