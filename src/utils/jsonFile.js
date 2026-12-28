import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

/**
 * Read a JSON file.
 *
 * - If the file does not exist, the supplied fallback is returned.
 * - If the file contains invalid JSON, a clear human-readable error is thrown.
 * - Any other read error is also thrown as an Error.
 *
 * @param {string} filePath - Path to the JSON file.
 * @param {*} [fallback] - Value returned when the file is missing.
 * @returns {Promise<*>} Parsed JSON content, or the fallback.
 */
export async function readJson(filePath, fallback) {
  let raw;
  try {
    raw = await fs.readFile(filePath, 'utf8');
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return fallback;
    }
    throw new Error(`Could not read "${filePath}": ${error.message}`);
  }

  if (raw.trim() === '') {
    throw new Error(`Corrupt JSON in "${filePath}": the file is empty`);
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    throw new Error(`Corrupt JSON in "${filePath}": ${error.message}`);
  }
}

/**
 * Write data to a JSON file atomically.
 *
 * The data is first written to a temporary file in the same directory,
 * then the temporary file is renamed over the destination file.
 *
 * @param {string} filePath - Path to the JSON file.
 * @param {*} data - Data to serialize.
 * @returns {Promise<void>}
 */
export async function writeJson(filePath, data) {
  const directory = path.dirname(filePath);

  // Create the parent directory (and any missing ancestors) if needed.
  await fs.mkdir(directory, { recursive: true });

  // Build a unique temporary file name in the same directory so that
  // the rename stays on the same filesystem (required for atomicity).
  const tempPath = path.join(
    directory,
    `.${path.basename(filePath)}.${process.pid}.${crypto.randomUUID()}.tmp`
  );

  try {
    await fs.writeFile(tempPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
    await fs.rename(tempPath, filePath);
  } catch (error) {
    // Clean up the temporary file if the write failed.
    try {
      await fs.unlink(tempPath);
    } catch {
      // Ignore cleanup errors.
    }
    throw new Error(`Could not write "${filePath}": ${error.message}`);
  }
}
