import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1AllocationsDeck} from "@/lib/public-s1-allocations-deck";

export const metadata:Metadata={
  title:s1AllocationsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Decide which group exchanges count, compare seating rules across rows, and place identical vacancies.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1AllocationsDeck}/>;
}
