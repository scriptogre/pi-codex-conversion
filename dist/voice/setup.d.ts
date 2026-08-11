import type { CodexConversionConfig } from "../adapter/activation/config.ts";
import type { CodexVoiceMode } from "./ui.ts";
export type VoiceAudioSetting = "voice.inputDevice" | "voice.outputDevice";
export declare function missingVoiceAudioSettings(config: CodexConversionConfig, mode: "realtime" | "dictation"): VoiceAudioSetting[];
export declare function formatVoiceAudioError(error: Error, mode: CodexVoiceMode, config: CodexConversionConfig): string;
export declare function buildVoiceSetupInstructions(options: {
    configPath: string;
    helperPath: string | undefined;
    missing: VoiceAudioSetting[];
    retryCommand: string;
}): string;
export declare function formatVoiceShortcut(value: string): string;
