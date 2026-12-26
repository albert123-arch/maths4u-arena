import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amChordsAndSegmentsDeck} from "@/lib/public-am-chords-and-segments-deck";

export const metadata:Metadata={
  title:amChordsAndSegmentsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Bisect a chord, trace a segment boundary and use radian measure to separate sectors, triangles and segments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amChordsAndSegmentsDeck}/>;
}
