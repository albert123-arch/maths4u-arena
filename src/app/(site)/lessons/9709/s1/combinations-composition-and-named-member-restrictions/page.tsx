import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1SelectionsDeck} from "@/lib/public-s1-selections-deck";

export const metadata:Metadata={
  title:s1SelectionsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Choose teams by composition, handle named candidates and find when a construction counts the same group different numbers of times.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1SelectionsDeck}/>;
}
