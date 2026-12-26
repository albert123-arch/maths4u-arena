import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amGroupQuotasDeck} from "@/lib/public-am-group-quotas-deck";

export const metadata:Metadata={
  title:amGroupQuotasDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Choose unordered groups with required people, quotas and pair rules. Test possible splits, count disjoint cases and check complements.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amGroupQuotasDeck}/>;
}
