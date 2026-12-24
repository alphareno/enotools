import type { Metadata } from "next";
import { tools } from "@/lib/tools";
import { AdSlot } from "@/components/AdSlot";
import { Inventory } from "@/components/Inventory";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "All Tools",
  description: "Every EnoTools utility in one inventory. Filter by category or name.",
};

export default function ToolsPage() {
  return (
    <div className="grid gap-3.5">
      <PageHead
        tag="All tools"
        title="Inventory"
        description={`${tools.length} free tools. They run in your browser and do not upload your input.`}
      />
      <Inventory withFilter />
      <AdSlot size="leader" />
    </div>
  );
}
