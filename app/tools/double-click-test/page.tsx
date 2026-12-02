import { getTool, toolMetadata } from "@/modules/tools/registry";
import { ToolShell } from "@/modules/tools/components/tool-shell";
import { DoubleClickTest } from "@/modules/tools/components/double-click-test";

const tool = getTool("double-click-test")!;

export const metadata = toolMetadata("double-click-test");

export default function Page() {
  return (
    <ToolShell tool={tool}>
      <DoubleClickTest />
    </ToolShell>
  );
}
