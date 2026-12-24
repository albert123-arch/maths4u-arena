import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {compareQuantitiesDeck} from "@/lib/public-s8-ordering-decimals-deck";

export const metadata:Metadata={
  title:compareQuantitiesDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Compare signed fractions, measurements and race times. Investigate fifth terms and test interval boundaries on a number line.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={compareQuantitiesDeck}/>;
}
