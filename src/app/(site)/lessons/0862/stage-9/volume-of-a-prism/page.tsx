import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {prismVolume9Deck} from "@/lib/public-s9-volume-of-a-prism-deck";

export const metadata:Metadata={
  title:prismVolume9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Slide a section through a rotating prism, investigate hollow cylinders and use displaced water to find volume.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={prismVolume9Deck}/>;
}
