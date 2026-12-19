import { writeFile } from "node:fs/promises";

const version = process.argv[2];
if (!/^v\d+\.\d+\.\d+-preview\.\d+$/.test(version)) throw Error("Expected a preview tag");
const response = await fetch(`https://api.github.com/repos/nelostrix/NELO-Releases/releases/tags/${version}`);
if (!response.ok) throw Error(`Release unavailable (${response.status})`);
const release = await response.json();
if (release.draft || !release.prerelease || release.tag_name !== version) throw Error("Expected a public prerelease");
const base = "nelo-studio-" + version.substring(1).split("-")[0];
const assets = release.assets.filter(file =>
    ["x64.exe", "x86_64.AppImage", "amd64.deb", "x86_64.rpm"].some(s => file.name === base + "-" + s)
).map(({name, size, digest, browser_download_url, state}) => {
    if (state !== "uploaded" || !size || !/^sha256:[a-f0-9]{64}$/.test(digest || "") ||
        browser_download_url !== `https://github.com/nelostrix/NELO-Releases/releases/download/${version}/${name}`) throw Error(name);
    return {fileName: name, size: Math.round(size / 1048576) + " MiB", sha256: digest.slice(7), downloadUrl: browser_download_url};
});
if (!assets.length) throw Error("No installers published");
await writeFile(new URL("../src/data/preview.json",import.meta.url), JSON.stringify({version,assets},null,2)+"\n");
