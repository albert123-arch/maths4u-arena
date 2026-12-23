import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {ratesDeck} from "@/lib/public-rates-deck";

export const metadata:Metadata={
  title:ratesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Use steady rates, calculate distances and times, convert speed units and test whole-journey averages.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={ratesDeck}/>;
}
