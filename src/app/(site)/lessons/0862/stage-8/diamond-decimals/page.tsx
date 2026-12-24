import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {diamondDecimalsDeck} from "@/lib/public-s8-diamond-decimals-deck";

export const metadata:Metadata={
  title:diamondDecimalsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Investigate decimal midpoints in a square, explain how two calculations agree and construct more than one solution to the same puzzle.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={diamondDecimalsDeck}/>;
}
