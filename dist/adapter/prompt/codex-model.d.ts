import type { ExtensionContext } from "@earendil-works/pi-coding-agent";
export interface CodexLikeModelDescriptor {
    provider: string;
    api: string;
    id: string;
}
export declare function isOpenAICodexModel(model: Partial<CodexLikeModelDescriptor> | null | undefined): boolean;
export declare function isResponsesModel(model: Partial<CodexLikeModelDescriptor> | null | undefined): boolean;
export declare function isCodexLikeModel(model: Partial<CodexLikeModelDescriptor> | null | undefined): boolean;
export declare function isOpenAICodexContext(ctx: Pick<ExtensionContext, "model">): boolean;
export declare function isResponsesContext(ctx: Pick<ExtensionContext, "model">): boolean;
export declare function isOpenAIResponsesContext(ctx: Pick<ExtensionContext, "model">): boolean;
