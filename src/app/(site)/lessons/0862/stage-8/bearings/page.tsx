import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {bearingsStage8Deck} from "@/lib/public-s8-bearings-deck";

export const metadata:Metadata={
  title:bearingsStage8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Read a three-figure bearing, find a position on a scale map and explain return bearings with interactive north lines and a waypoint model.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={bearingsStage8Deck}/>;
}
