import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {algebraCheckpointDeck} from "@/lib/public-s8-expressions-formulae-and-equations-review-deck";

export const metadata:Metadata={
  title:algebraCheckpointDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"A mixed algebra review with an adjustable panel, checks of proposed solutions and a task on shared conditions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={algebraCheckpointDeck}/>;
}
