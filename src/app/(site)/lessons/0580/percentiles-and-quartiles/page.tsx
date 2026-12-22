import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {quartilesDeck} from "@/lib/public-quartiles-deck";

export const metadata:Metadata={
  title:quartilesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Mark ordered ranks, locate the middle half and compare samples. Discover how ties, extreme values and stated quartile rules affect the evidence.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={quartilesDeck}/>;
}
