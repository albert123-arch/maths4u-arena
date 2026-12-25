import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {stemLeaves8Deck} from "@/lib/public-s8-stem-and-leaf-diagrams-deck";

export const metadata:Metadata={
  title:stemLeaves8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Order leaves, decode a key, keep repeated measurements and compare distributions with back-to-back stem-and-leaf diagrams.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={stemLeaves8Deck}/>;
}
