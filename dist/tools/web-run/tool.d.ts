import type { ExtensionAPI, ExtensionContext, ToolDefinition } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";
export declare const WEB_SEARCH_UNSUPPORTED_MESSAGE = "web_run/imagegen requires an OpenAI Codex-compatible Responses provider or /login openai-codex";
declare const WEB_SEARCH_PARAMETERS: Type.TObject<{
    search_query: Type.TOptional<Type.TArray<Type.TObject<{
        q: Type.TString;
        recency: Type.TOptional<Type.TNumber>;
        domains: Type.TOptional<Type.TArray<Type.TString>>;
    }>>>;
    image_query: Type.TOptional<Type.TArray<Type.TObject<{
        q: Type.TString;
        recency: Type.TOptional<Type.TNumber>;
        domains: Type.TOptional<Type.TArray<Type.TString>>;
    }>>>;
    open: Type.TOptional<Type.TArray<Type.TObject<{
        ref_id: Type.TString;
        lineno: Type.TOptional<Type.TNumber>;
    }>>>;
    click: Type.TOptional<Type.TArray<Type.TObject<{
        ref_id: Type.TString;
        id: Type.TNumber;
    }>>>;
    find: Type.TOptional<Type.TArray<Type.TObject<{
        ref_id: Type.TString;
        pattern: Type.TString;
    }>>>;
    response_length: Type.TOptional<Type.TUnion<[Type.TLiteral<"short">, Type.TLiteral<"medium">, Type.TLiteral<"long">]>>;
    settings: Type.TOptional<Type.TObject<{
        search_context_size: Type.TOptional<Type.TUnion<[Type.TLiteral<"low">, Type.TLiteral<"medium">, Type.TLiteral<"high">]>>;
    }>>;
}>;
type WebRunOutput = Record<string, unknown> & {
    encrypted_output?: string | undefined;
    output_text?: string | undefined;
    output?: string | undefined;
    text?: string | undefined;
};
type WebRunExecutionResult = {
    text: string;
    details: WebRunOutput;
};
export interface WebSearchToolOptions {
    customRustBinariesDir?: string | undefined;
    sessionId?: string | undefined;
    model?: string | (() => string | undefined) | undefined;
    allowConfiguredProvider?: ((model: ExtensionContext["model"]) => boolean) | undefined;
    allowCodexProviderFallback?: boolean | undefined;
    customRendering?: boolean | undefined;
    promptSnippet?: boolean | undefined;
}
export declare function executeCodexWebSearch(params: Record<string, unknown>, ctx: ExtensionContext, signal: AbortSignal | undefined | null, options?: WebSearchToolOptions): Promise<WebRunExecutionResult>;
export declare function createWebSearchTool(name?: string, options?: WebSearchToolOptions): ToolDefinition<typeof WEB_SEARCH_PARAMETERS>;
export declare function registerWebSearchTool(pi: ExtensionAPI, name?: string, options?: WebSearchToolOptions): void;
export {};
