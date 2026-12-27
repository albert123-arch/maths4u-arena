import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1InverseDeck} from "@/lib/public-s1-inverse-deck";

export const metadata:Metadata={
  title:s1InverseDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Recover a cutoff, mean or standard deviation from shaded probabilities. Fit a normal distribution to two measured percentiles.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1InverseDeck}/>;
}
