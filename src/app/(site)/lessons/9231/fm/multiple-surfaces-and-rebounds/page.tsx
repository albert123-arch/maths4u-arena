import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmReboundsDeck} from "@/lib/public-fm-multiple-surfaces-and-rebounds-deck";

export const metadata:Metadata={
  title:fmReboundsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Resolve impacts in changing wall coordinates and model successive vertical bounces.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmReboundsDeck}/>;
}
