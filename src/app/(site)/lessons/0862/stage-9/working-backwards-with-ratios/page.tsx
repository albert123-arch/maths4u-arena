import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {backRatio9Deck} from "@/lib/public-s9-working-backwards-with-ratios-deck";

export const metadata:Metadata={
  title:backRatio9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Recover missing shares and totals, connect two ratios and test a polygon window design.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={backRatio9Deck}/>;
}
