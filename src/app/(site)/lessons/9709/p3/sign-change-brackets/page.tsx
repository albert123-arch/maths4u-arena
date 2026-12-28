import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3BracketsDeck} from "@/lib/public-p3-sign-change-brackets-deck";

export const metadata:Metadata={
  title:p3BracketsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Compare continuous graphs, locate sign changes, narrow root brackets and test uniqueness with five interactive experiments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3BracketsDeck}/>;
}
