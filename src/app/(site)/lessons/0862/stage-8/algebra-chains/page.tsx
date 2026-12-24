import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {algebraChainsDeck} from "@/lib/public-s8-algebra-chains-deck";

export const metadata:Metadata={
  title:algebraChainsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Investigate missing cards, swap operations and design algebra chains with one or more possible starting values.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={algebraChainsDeck}/>;
}
