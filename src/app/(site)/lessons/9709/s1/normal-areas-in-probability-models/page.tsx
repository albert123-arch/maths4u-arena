import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1NormalModelsDeck} from "@/lib/public-s1-normal-models-deck";

export const metadata:Metadata={
  title:s1NormalModelsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Use a normal area as the starting probability in conditional questions, weighted routes, independent readings and exact binomial counts.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1NormalModelsDeck}/>;
}
