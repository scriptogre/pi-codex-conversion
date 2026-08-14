import { type CodexConversionConfig } from "./config.ts";
export declare const CODEX_CONVERSION_CONFIG_BASENAME = "pi-codex-conversion.json";
export declare function getCodexConversionConfigPath(agentDir?: string): string;
export declare function readCodexConversionConfig(configPath?: string): CodexConversionConfig;
export declare function writeCodexConversionConfig(config: CodexConversionConfig, configPath?: string): {
    ok: true;
} | {
    ok: false;
    error: string;
};
