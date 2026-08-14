import { renderPiSteer } from "../prompts.js";
import { utf8Chunks } from "./wire.js";
const HANDOFF_CHUNK_BYTES = 500;
export function realtimeHandoffChannel(stopReason) {
    return stopReason === "toolUse" ? "commentary" : "speakable";
}
export class RealtimeDelegationHandoff {
    peer;
    callbacks;
    activeDelegationId;
    buffer = "";
    streamedProgress = false;
    constructor(peer, callbacks) {
        this.peer = peer;
        this.callbacks = callbacks;
    }
    activate(id) {
        if (!this.callbacks.isActive() || this.activeDelegationId === id)
            return;
        const previousDelegationId = this.activeDelegationId;
        this.finishMessage("speakable");
        if (!this.callbacks.isActive())
            return;
        if (previousDelegationId)
            this.callbacks.onSettled(previousDelegationId);
        this.activeDelegationId = id;
    }
    mirrorPiSteer(input) {
        const delegationId = this.activeDelegationId;
        const frame = renderPiSteer(input);
        if (!this.callbacks.isActive() || !delegationId || !frame)
            return false;
        try {
            this.send(delegationId, "commentary", frame);
            return true;
        }
        catch (error) {
            this.callbacks.onFailure(asError(error));
            return false;
        }
    }
    stream(delta) {
        if (!this.callbacks.isActive() || !this.activeDelegationId || !delta)
            return;
        this.buffer += delta;
        for (;;) {
            const boundary = this.streamedProgress
                ? paragraphBoundary(this.buffer)
                : secondSentenceBoundary(this.buffer);
            if (boundary === undefined)
                break;
            const chunk = this.buffer.slice(0, boundary);
            this.buffer = this.buffer.slice(boundary);
            if (chunk.trim())
                this.sendProgress(chunk);
        }
    }
    finishMessage(channel, fallback = "") {
        const delegationId = this.activeDelegationId;
        const text = fallback || this.buffer;
        this.buffer = "";
        this.streamedProgress = false;
        if (!this.callbacks.isActive() || !delegationId || !text)
            return;
        if (channel === "speakable")
            this.callbacks.onStatus("speaking");
        try {
            this.send(delegationId, channel, text);
        }
        catch (error) {
            this.callbacks.onFailure(asError(error));
        }
    }
    finishProgress(fallback = "") {
        const text = fallback || this.buffer;
        this.buffer = "";
        const active = this.callbacks.isActive() && Boolean(this.activeDelegationId);
        if (active && text)
            this.sendProgress(text, false);
        this.streamedProgress = false;
    }
    hasStreamedProgress() {
        return this.streamedProgress;
    }
    sendProgress(text, markStreamed = true) {
        this.callbacks.onStatus("speaking");
        try {
            for (const content of utf8Chunks(text, HANDOFF_CHUNK_BYTES)) {
                this.peer.sendData({
                    type: "session.context.append",
                    channel: "speakable",
                    content: [{ type: "input_text", text: content }],
                });
            }
            if (markStreamed)
                this.streamedProgress = true;
        }
        catch (error) {
            this.callbacks.onFailure(asError(error));
        }
    }
    settle() {
        this.finishMessage("speakable");
        if (this.activeDelegationId)
            this.callbacks.onSettled(this.activeDelegationId);
        this.activeDelegationId = undefined;
        if (this.callbacks.isActive())
            this.callbacks.onStatus("listening");
    }
    clear() {
        this.buffer = "";
        this.streamedProgress = false;
        this.activeDelegationId = undefined;
    }
    send(delegationId, channel, content) {
        for (const text of utf8Chunks(content, HANDOFF_CHUNK_BYTES)) {
            this.peer.sendData({ type: "delegation.context.append", delegation_item_id: delegationId, channel, content: [{ type: "input_text", text }] });
        }
    }
}
function secondSentenceBoundary(text) {
    const ends = [...text.matchAll(/[.!?](?:["')\]]+)?(?=\s|$)/g)];
    return ends[1]?.index === undefined ? undefined : ends[1].index + ends[1][0].length;
}
function paragraphBoundary(text) {
    const match = /\n\s*\n/.exec(text);
    return match?.index === undefined ? undefined : match.index + match[0].length;
}
function asError(error) {
    return error instanceof Error ? error : new Error(String(error));
}
