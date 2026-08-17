import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

interface PiPackageManifest {
	pi?: { extensions?: string[] };
}

test("Pi extension entries exist in the Git checkout", () => {
	const manifest = JSON.parse(readFileSync("package.json", "utf8")) as PiPackageManifest;
	const extensions = manifest.pi?.extensions ?? [];
	assert.ok(extensions.length > 0, "package.json must declare a Pi extension");
	for (const extension of extensions) {
		assert.ok(existsSync(resolve(extension)), `missing Pi extension entry: ${extension}`);
	}
});
