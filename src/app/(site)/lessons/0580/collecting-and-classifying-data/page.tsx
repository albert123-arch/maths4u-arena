import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {collectingDeck} from "@/lib/public-collecting-deck";

export const metadata:Metadata={
  title:collectingDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Plan a fair survey, distinguish categories, counts and measurements, and run a data collection experiment before interpreting results.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={collectingDeck}/>;
}
