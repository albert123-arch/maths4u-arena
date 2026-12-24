import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {inequalitySetsDeck} from "@/lib/public-s8-inequalities-deck";

export const metadata:Metadata={
  title:inequalitySetsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Explore inequalities with number lines, draw open and closed intervals, and construct conditions for a set of integers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={inequalitySetsDeck}/>;
}
