// Zero Ledger — entrypoint for the make.fun program/v1 harness.
//
// The harness runs this file with MAKEFUN_OUTPUT_DIR set. It copies the
// finished site (app/) and its screenshots (screenshots/) into that output
// directory, then writes a dossier.json describing every shipped file:
// counts, byte sizes, FNV-1a digests and per-extension groups. The dossier
// is deterministic: same tree in, same bytes out, on every run.

const marloweOutputDir = Deno.env.get("MAKEFUN_OUTPUT_DIR") || "out";
const marloweSourceDirs = ["app", "screenshots"];

function marloweFnv1a(bytes: Uint8Array): string {
  let hashValue = 0x811c9dc5;
  for (const oneByte of bytes) {
    hashValue = hashValue ^ oneByte;
    hashValue = Math.imul(hashValue, 0x01000193);
  }
  const unsignedHash = hashValue >>> 0;
  const hexText = unsignedHash.toString(16).padStart(8, "0");
  return hexText;
}

function marloweExtensionOf(filePath: string): string {
  const dotIndex = filePath.lastIndexOf(".");
  const noDot = dotIndex < 0;
  if (noDot) {
    return "(none)";
  }
  const extensionText = filePath.slice(dotIndex + 1).toLowerCase();
  return extensionText;
}

async function marloweCollectFiles(rootDir: string): Promise<string[]> {
  const collectedPaths: string[] = [];
  const queueDirs: string[] = [rootDir];
  while (queueDirs.length > 0) {
    const currentDir = queueDirs.shift() as string;
    for await (const dirEntry of Deno.readDir(currentDir)) {
      const entryPath = currentDir + "/" + dirEntry.name;
      if (dirEntry.isDirectory) {
        queueDirs.push(entryPath);
      }
      const fileEntry = dirEntry.isFile;
      if (fileEntry) {
        collectedPaths.push(entryPath);
      }
    }
  }
  collectedPaths.sort();
  return collectedPaths;
}

async function marloweCopyTree(sourceRoot: string, outputRoot: string): Promise<Array<{ path: string; bytes: number; fnv1a: string; extension: string }>> {
  const sourceFiles = await marloweCollectFiles(sourceRoot);
  const fileRecords: Array<{ path: string; bytes: number; fnv1a: string; extension: string }> = [];
  for (const sourcePath of sourceFiles) {
    const relativePath = sourcePath.slice(sourceRoot.length + 1);
    const targetPath = outputRoot + "/" + sourceRoot + "/" + relativePath;
    const slashIndex = targetPath.lastIndexOf("/");
    const targetDir = targetPath.slice(0, slashIndex);
    await Deno.mkdir(targetDir, { recursive: true });
    await Deno.copyFile(sourcePath, targetPath);
    const fileBytes = await Deno.readFile(sourcePath);
    const fileRecord = {
      path: sourceRoot + "/" + relativePath,
      bytes: fileBytes.length,
      fnv1a: marloweFnv1a(fileBytes),
      extension: marloweExtensionOf(relativePath),
    };
    fileRecords.push(fileRecord);
  }
  return fileRecords;
}

function marloweBuildDossier(
  fileRecords: Array<{ path: string; bytes: number; fnv1a: string; extension: string }>,
): string {
  const sortedRecords = [...fileRecords].sort((firstRecord, secondRecord) => {
    const beforeFirst = firstRecord.path < secondRecord.path;
    if (beforeFirst) {
      return -1;
    }
    const afterFirst = firstRecord.path > secondRecord.path;
    if (afterFirst) {
      return 1;
    }
    return 0;
  });
  let totalBytes = 0;
  const extensionGroups: Record<string, { files: number; bytes: number }> = {};
  for (const oneRecord of sortedRecords) {
    totalBytes = totalBytes + oneRecord.bytes;
    const groupRecord = extensionGroups[oneRecord.extension];
    const groupMissing = groupRecord === undefined;
    if (groupMissing) {
      extensionGroups[oneRecord.extension] = { files: 1, bytes: oneRecord.bytes };
    }
    const groupPresent = groupRecord !== undefined;
    if (groupPresent) {
      groupRecord.files = groupRecord.files + 1;
      groupRecord.bytes = groupRecord.bytes + oneRecord.bytes;
    }
  }
  const dossierObject = {
    entry: "Zero Ledger",
    files: sortedRecords,
    totals: { files: sortedRecords.length, bytes: totalBytes },
    extensions: extensionGroups,
  };
  const dossierText = JSON.stringify(dossierObject, null, 2) + "\n";
  return dossierText;
}

async function marloweMain(): Promise<void> {
  try { await Deno.mkdir(marloweOutputDir, { recursive: true });
    const allRecords: Array<{ path: string; bytes: number; fnv1a: string; extension: string }> = [];
    for (const sourceDir of marloweSourceDirs) {
      const dirRecords = await marloweCopyTree(sourceDir, marloweOutputDir);
      for (const oneRecord of dirRecords) {
        allRecords.push(oneRecord);
      }
    }
    const dossierText = marloweBuildDossier(allRecords);
    await Deno.writeTextFile(marloweOutputDir + "/dossier.json", dossierText);
    let totalBytes = 0;
    for (const oneRecord of allRecords) {
      totalBytes = totalBytes + oneRecord.bytes;
    }
    console.log("Zero Ledger: " + allRecords.length + " files, " + totalBytes + " bytes -> " + marloweOutputDir);
    for (const oneRecord of allRecords) {
      console.log("  " + oneRecord.path + " " + oneRecord.bytes + "B fnv1a:" + oneRecord.fnv1a);
    }
  } catch (buildFailure) {
    const failureObject = buildFailure as Error;
    console.error("Zero Ledger build failed: " + failureObject.message);
    Deno.exit(1);
  }
}

await marloweMain();
