import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1StraightConnectionsDeck} from "@/lib/public-m1-straight-line-connections-deck";

export const metadata:Metadata={
  title:m1StraightConnectionsDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Use whole-system and separate force diagrams to model towing, braking, zero connector force and the transition to a slack rope.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1StraightConnectionsDeck}/>;
}
