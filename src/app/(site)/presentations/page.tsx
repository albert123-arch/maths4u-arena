import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { Platform } from "@/components/platform";
import { PresentationScreen } from "@/components/presentation-screen";
import { requirePresentationAccess } from "@/lib/presentation-access";
import { COOKIE } from "@/lib/security";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Presentations | Maths4U Arena",
  robots: { index: false, follow: false, noarchive: true, nocache: true },
};

export default async function PrivatePresentations() {
  const token = (await cookies()).get(COOKIE)?.value;
  const access = await requirePresentationAccess(token, await headers()).catch(() => null);
  if (!access) notFound();
  return <Platform presentations={<PresentationScreen key={access.session} session={access.session} />} />;
}
