import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {gradient8Deck} from "@/lib/public-s8-gradient-and-intercept-deck";

export const metadata:Metadata={
  title:gradient8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Investigate parallel lines and shared intercepts. Measure a signed gradient, recover a line from points and interpret rate units.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={gradient8Deck}/>;
}
