import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmBankedDeck} from "@/lib/public-fm-banked-roads-and-limiting-speeds-deck";

export const metadata:Metadata={
  title:fmBankedDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Resolve normal and signed friction on a banked curve. Explore smooth, limiting and unbounded speed cases in section and 3D.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmBankedDeck}/>;
}
