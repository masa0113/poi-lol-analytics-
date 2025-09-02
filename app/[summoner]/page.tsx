import { ClientComponent } from "@/components/client-component";

export default async function Page({
  params,
}: {
  params: Promise<{ summoner: string }>;
}) {
  const { summoner } = await params;

  return <ClientComponent summoner={summoner} />;
}
