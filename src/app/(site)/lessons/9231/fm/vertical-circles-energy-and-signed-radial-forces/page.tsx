import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmVerticalDeck} from "@/lib/public-fm-vertical-circles-energy-and-signed-radial-forces-deck";

export const metadata:Metadata={
  title:fmVerticalDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Follow a particle up a vertical circle, combine energy with radial forces and compare a string, a rod and a threaded bead.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmVerticalDeck}/>;
}
