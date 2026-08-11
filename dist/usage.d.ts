import type { ExtensionContext } from "@earendil-works/pi-coding-agent";
export interface CodexUsageWindow {
    usedPercent?: number | undefined;
    windowMinutes?: number | undefined;
    resetsAt?: number | undefined;
}
export interface CodexUsageLimit {
    limitId: string;
    limitName?: string | undefined;
    primary?: CodexUsageWindow | undefined;
    secondary?: CodexUsageWindow | undefined;
}
export interface CodexUsageSnapshot {
    planType?: string | undefined;
    limits: CodexUsageLimit[];
    resetCredits?: CodexRateLimitResetCredits | undefined;
    raw: unknown;
}
export interface CodexRateLimitResetCredit {
    id?: string | undefined;
    resetType?: string | undefined;
    status?: string | undefined;
    grantedAt?: string | undefined;
    expiresAt?: string | undefined;
    redeemStartedAt?: string | undefined;
    redeemedAt?: string | undefined;
    title?: string | undefined;
    description?: string | undefined;
}
export interface CodexRateLimitResetCredits {
    availableCount: number;
    credits: CodexRateLimitResetCredit[];
    raw: unknown;
}
export type CodexRateLimitResetConsumeOutcome = "reset" | "already_redeemed" | "nothing_to_reset" | "no_credit" | "unknown";
export interface CodexRateLimitResetConsumeResult {
    outcome: CodexRateLimitResetConsumeOutcome;
    windowsReset?: number | undefined;
    raw: unknown;
}
export declare function buildCodexUsageUrl(): string;
export declare function buildCodexRateLimitResetCreditsUrl(): string;
export declare function buildCodexRateLimitResetConsumeUrl(): string;
export declare function parseCodexRateLimitResetCreditsPayload(payload: unknown): CodexRateLimitResetCredits | undefined;
export declare function parseCodexUsagePayload(payload: unknown): CodexUsageSnapshot;
export declare function codexWeeklyUsageLeft(snapshot: CodexUsageSnapshot): number | undefined;
export declare function fetchCodexUsage(ctx: ExtensionContext): Promise<CodexUsageSnapshot>;
export declare function fetchCodexWeeklyUsageLeft(ctx: ExtensionContext): Promise<number | undefined>;
export declare function createCodexRateLimitResetRedeemRequestId(): string;
export declare function consumeCodexRateLimitResetCredit(ctx: ExtensionContext, redeemRequestId?: string): Promise<CodexRateLimitResetConsumeResult>;
export declare function formatCodexUsage(snapshot: CodexUsageSnapshot): string;
