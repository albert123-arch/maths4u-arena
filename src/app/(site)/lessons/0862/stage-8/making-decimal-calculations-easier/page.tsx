import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {efficientDecimalsDeck} from "@/lib/public-s8-making-decimal-calculations-easier-deck";

export const metadata:Metadata={
  title:efficientDecimalsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Compare the effect of brackets, use an exact strip adjustment and recombine shares to simplify decimal arithmetic.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={efficientDecimalsDeck}/>;
}
