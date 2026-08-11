import type { SessionEntry } from "@earendil-works/pi-coding-agent";
type SearchInputMessage = {
    type: "message";
    role: "user" | "assistant";
    content: Array<{
        type: "input_text" | "output_text";
        text: string;
    }>;
};
export declare function buildWebSearchInput(entries: SessionEntry[]): SearchInputMessage[] | undefined;
export {};
