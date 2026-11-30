
import { Suspense } from "react";
import EventDetails from "@/components/organizer/EventDetails";

async function EventDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <EventDetails id={id} />;
}

export default function OrganizerEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-muted-foreground">
          Loading event...
        </p>
      }
    >
      <EventDetailsContent params={params} />
    </Suspense>
  );
}
