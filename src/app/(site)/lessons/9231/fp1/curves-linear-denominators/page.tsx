import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RationalLinearDeck} from "@/lib/public-fp1-curves-linear-denominators-deck";

export const metadata:Metadata={
  title:fp1RationalLinearDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Construct complete sketches with one pole, test derivative signs, classify turns, prove a gradient bound and count intercepts from tangencies.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RationalLinearDeck}/>;
}
