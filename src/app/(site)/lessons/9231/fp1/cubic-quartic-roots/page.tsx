import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RootsCubicQuarticDeck} from "@/lib/public-fp1-cubic-quartic-roots-deck";

export const metadata:Metadata={
  title:fp1RootsCubicQuarticDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Use every root position in cubic and quartic equations, including repeated roots. Find signed coefficient ratios and rebuild a polynomial from its roots.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RootsCubicQuarticDeck}/>;
}
