import { getTool, toolMetadata } from "@/modules/tools/registry";
import { ToolShell } from "@/modules/tools/components/tool-shell";
import { UnitConverter } from "@/modules/tools/components/unit-converter";

const tool = getTool("unit-converter")!;

export const metadata = toolMetadata("unit-converter");

export default function Page() {
  return (
    <ToolShell tool={tool}>
      <UnitConverter />
      {/* One contextual pointer to our sister site for people converting
         gallons and litres because they want a pool/pond/tank's capacity. */}
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Need to know how many gallons or litres a pool, pond or aquarium holds? Our sister site{" "}
        <a
          href="https://gallonsmart.com/"
          className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
        >
          GallonSmart
        </a>{" "}
        works it out from the dimensions.
      </p>
    </ToolShell>
  );
}
