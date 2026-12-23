import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {takingSamplesDeck} from "@/lib/public-s7-taking-samples-deck";

export const metadata:Metadata={
  title:takingSamplesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Compare sampling methods, experiment with sample size and design a survey that represents the intended population.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={takingSamplesDeck}/>;
}
