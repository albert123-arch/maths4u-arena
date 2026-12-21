import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {substitutionDeck} from "@/lib/public-substitution-deck";

export const metadata:Metadata={
  title:substitutionDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Replace whole inputs, explore perimeters, build tables and test when a formula has no value.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={substitutionDeck}/>;
}
