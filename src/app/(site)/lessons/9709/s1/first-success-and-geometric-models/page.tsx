import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1GeometricDeck} from "@/lib/public-s1-geometric-deck";

export const metadata:Metadata={
  title:s1GeometricDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Follow a first success, compare waiting-time tails, recover a success chance and calculate the mean with or without a deadline.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1GeometricDeck}/>;
}
