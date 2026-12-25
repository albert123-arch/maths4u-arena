import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {prismArea9Deck} from "@/lib/public-s9-surface-area-of-a-prism-deck";

export const metadata:Metadata={
  title:prismArea9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Open a cylinder into a net, choose exposed faces and compare designs in three rotating models. Work backwards from total area.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={prismArea9Deck}/>;
}
