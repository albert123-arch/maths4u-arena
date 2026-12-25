import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {estimate9Deck} from "@/lib/public-s9-surds-deck";

export const metadata:Metadata={
  title:estimate9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Use neighbouring squares and cubes, test halfway values and apply estimates to lengths and surface areas of rotatable cubes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={estimate9Deck}/>;
}
