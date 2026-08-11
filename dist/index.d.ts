import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { mergeAdapterTools, restoreTools, stripAdapterTools } from "./adapter/activation/activation.ts";
import { getCodexSkillPaths } from "./adapter/prompt/skills.ts";
export default function codexConversion(pi: ExtensionAPI): Promise<void>;
export { getCodexSkillPaths, mergeAdapterTools, restoreTools, stripAdapterTools };
