import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1NormalTablesDeck} from "@/lib/public-s1-normal-tables-deck";

export const metadata:Metadata={
  title:s1NormalTablesDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Locate a standard normal table entry, sketch the required region and standardise both limits to find a probability.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1NormalTablesDeck}/>;
}
