import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {integerSumsDeck} from "@/lib/public-s7-integer-sums-deck";

export const metadata:Metadata={
  title:integerSumsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Explore signed changes with a number line, thermometers and addition pyramids. Test and explain a rule for every integer.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={integerSumsDeck}/>;
}
