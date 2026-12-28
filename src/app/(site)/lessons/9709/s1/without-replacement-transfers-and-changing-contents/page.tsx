import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1ChangingSamplesDeck} from "@/lib/public-s1-changing-samples-deck";

export const metadata:Metadata={
  title:s1ChangingSamplesDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Track draws without replacement, unordered selections, transfers between bags and experiments that end at the second red.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1ChangingSamplesDeck}/>;
}
