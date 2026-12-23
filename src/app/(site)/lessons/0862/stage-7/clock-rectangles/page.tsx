import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {clockRectanglesDeck} from "@/lib/public-s7-clock-rectangles-deck";

export const metadata:Metadata={
  title:clockRectanglesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Draw clock rectangles, test shapes on a dial and count every pair of diameters without repeats.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={clockRectanglesDeck}/>;
}
