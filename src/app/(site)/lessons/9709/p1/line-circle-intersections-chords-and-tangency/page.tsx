import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1ChordsDeck} from "@/lib/public-p1-chords-deck";

export const metadata:Metadata={
  title:p1ChordsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Find intersection points, read the discriminant, bisect a chord and explore tangency and the angle in a semicircle.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1ChordsDeck}/>;
}
