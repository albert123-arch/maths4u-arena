import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {digitShiftsDeck} from "@/lib/public-s7-digit-shifts-deck";

export const metadata:Metadata={
  title:digitShiftsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Track digits in a fixed place value chart, build powers of ten and convert a length between four metric units.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={digitShiftsDeck}/>;
}
