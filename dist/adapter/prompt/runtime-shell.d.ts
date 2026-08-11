export declare const CODEX_FALLBACK_SHELL = "/bin/bash";
export declare function isFishShell(shell: string | undefined): boolean;
export declare function getCodexRuntimeShell(shell: string | undefined): string;
export declare function getCodexShellArgs(shell: string, command: string, login: boolean): string[];
export declare function getDefaultCodexRuntimeShell(): string;
