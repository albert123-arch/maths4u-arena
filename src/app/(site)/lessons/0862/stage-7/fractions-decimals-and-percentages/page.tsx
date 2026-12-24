import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fractionPercentsDeck} from "@/lib/public-s7-fractions-decimals-percentages-deck";

export const metadata:Metadata={
  title:fractionPercentsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Use equal sectors, hundred squares, bars and eighths to compare shares and find percentages of amounts.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fractionPercentsDeck}/>;
}
