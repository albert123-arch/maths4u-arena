import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1CommonPerpendicularDeck} from "@/lib/public-fp1-common-perpendicular-deck";

export const metadata:Metadata={
  title:fp1CommonPerpendicularDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Find the two feet on skew lines with independent parameters. Check both perpendicularity conditions, write a full line equation and test for uniqueness.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1CommonPerpendicularDeck}/>;
}
