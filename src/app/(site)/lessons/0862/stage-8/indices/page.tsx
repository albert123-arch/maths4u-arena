import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {indexPatternsDeck} from "@/lib/public-s8-indices-deck";

export const metadata:Metadata={
  title:indexPatternsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Explore a table of powers, compare swapped bases and indices, and explain the laws for products and quotients.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={indexPatternsDeck}/>;
}
