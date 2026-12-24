import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {integerCheckpointDeck} from "@/lib/public-s8-integers-review-deck";

export const metadata:Metadata={
  title:integerCheckpointDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Test your reasoning with factors, signed operations, roots and index laws in a mixed review.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={integerCheckpointDeck}/>;
}
