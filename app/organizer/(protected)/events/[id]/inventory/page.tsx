import { Suspense } from "react";
import EventInventory from "@/components/organizer/EventInventory";

async function InventoryContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <EventInventory eventId={id} />;
}

export default function EventInventoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-muted-foreground">
          Loading ticket inventory...
        </p>
      }
    >
      <InventoryContent params={params} />
    </Suspense>
  );
}