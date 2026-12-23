import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {openIntervalsDeck} from "@/lib/public-s7-open-intervals-deck";

export const metadata:Metadata={
  title:openIntervalsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Read and draw open rays, try decimal values, compare a ray with a point and find the nearest integer beyond a strict boundary.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={openIntervalsDeck}/>;
}
