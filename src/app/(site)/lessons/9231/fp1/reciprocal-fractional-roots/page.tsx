import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RootsFractionalDeck} from "@/lib/public-fp1-reciprocal-fractional-roots-deck";

export const metadata:Metadata={
  title:fp1RootsFractionalDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Test forbidden inputs and outputs, form reciprocal equations and check the degree of a fractional transformation in five interactive experiments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RootsFractionalDeck}/>;
}
