import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fractionsDeck} from "@/lib/public-fractions-deck";

export const metadata:Metadata={
  title:fractionsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Investigate products, common denominators and fraction division. Use bars to find an unknown whole and track successive changes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fractionsDeck}/>;
}
