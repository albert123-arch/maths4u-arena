import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmContactsDeck} from "@/lib/public-fm-contact-forces-and-limiting-friction-deck";

export const metadata:Metadata={
  title:fmContactsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Resolve contact forces, test the friction limits and find the possible loads on a ladder with one or two rough contacts.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmContactsDeck}/>;
}
