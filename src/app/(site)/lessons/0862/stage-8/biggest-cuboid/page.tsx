import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {biggestCuboid8Deck} from "@/lib/public-s8-biggest-cuboid-deck";

export const metadata:Metadata={
  title:biggestCuboid8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Investigate how to cut six rectangular faces from a square sheet, test exact grid layouts and prove the largest possible volume.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={biggestCuboid8Deck}/>;
}
