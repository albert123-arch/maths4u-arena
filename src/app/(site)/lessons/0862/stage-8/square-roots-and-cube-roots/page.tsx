import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {rootsAndSetsDeck} from "@/lib/public-s8-square-roots-and-cube-roots-deck";

export const metadata:Metadata={
  title:rootsAndSetsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Explore the roots of squares and cubes, explain neighbouring products and sort rational numbers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={rootsAndSetsDeck}/>;
}
