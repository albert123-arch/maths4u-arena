import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {routes9Deck} from "@/lib/public-s9-combinations-of-transformations-deck";

export const metadata:Metadata={
  title:routes9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Trace pairs of rigid movements in both orders, land a triangular marker and explain why a combination preserves congruence.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={routes9Deck}/>;
}
