import { realpathSync } from "node:fs";
import { realpath, mkdir, open, readdir, stat, readFile, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { McpServer } from "@modelcontextprotocol/server";
import OpenAI, { toFile } from "openai";
import * as z from "zod/v4";

const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = realpathSync(path.resolve(serverDirectory, "../.."));
const imagesDirectory = path.join(projectRoot, "public", "images");
const envFile = path.join(projectRoot, ".env.local");
const defaultOutputDirectory = "public/images";
const defaultImageModel = "gpt-image-2.5-sunburst";
const maxImageBytes = 50_000_000;
const maxBase64Length = Math.ceil(maxImageBytes / 3) * 4;
const formatsByExtension = new Map([
  [".png", "png"],
  [".jpg", "jpeg"],
  [".jpeg", "jpeg"],
  [".webp", "webp"],
]);

dotenv.config({ path: envFile, quiet: true });

const imageSizeSchema = z
  .string()
  .regex(/^(auto|\d{2,4}x\d{2,4})$/i)
  .refine((size) => {
    if (size.toLowerCase() === "auto") return true;
    const [width, height] = size.split("x").map(Number);
    return (
      width <= 3840 &&
      height <= 3840 &&
      width % 16 === 0 &&
      height % 16 === 0 &&
      width / height <= 3 &&
      height / width <= 3
    );
  }, "Use auto or dimensions divisible by 16, up to 3840 pixels per edge and within a 3:1 aspect ratio.");

const filenameSchema = z
  .string()
  .min(1)
  .max(128)
  .regex(/^[a-z0-9][a-z0-9._-]*\.(?:png|jpe?g|webp)$/i)
  .describe("A new filename ending in .png, .jpg, .jpeg, or .webp.");

function isWithinDirectory(directory, candidate) {
  const relativePath = path.relative(directory, candidate);
  return (
    relativePath === "" ||
    (relativePath !== ".." &&
      !relativePath.startsWith(`..${path.sep}`) &&
      !path.isAbsolute(relativePath))
  );
}

function samePath(first, second) {
  return path.resolve(first).toLowerCase() === path.resolve(second).toLowerCase();
}

function resolveOutputDirectory(outputDirectory = defaultOutputDirectory) {
  if (typeof outputDirectory !== "string" || outputDirectory.trim() === "") {
    throw new Error("outputDirectory must be a project-relative path inside public/images.");
  }

  const resolvedDirectory = path.isAbsolute(outputDirectory)
    ? path.resolve(outputDirectory)
    : path.resolve(projectRoot, outputDirectory);

  if (!isWithinDirectory(imagesDirectory, resolvedDirectory)) {
    throw new Error("Images can only be saved inside public/images.");
  }

  return resolvedDirectory;
}

function validateImageFilename(filename) {
  const parsed = filenameSchema.safeParse(filename);
  if (!parsed.success) {
    throw new Error("Use a plain filename ending in .png, .jpg, .jpeg, or .webp.");
  }

  return formatsByExtension.get(path.extname(filename).toLowerCase());
}

function detectImageFormat(buffer) {
  if (
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  ) {
    return "png";
  }

  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "jpeg";
  }

  if (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "webp";
  }

  throw new Error("The supplied data is not a supported PNG, JPEG, or WebP image.");
}

function decodeImageData(imageData, filename) {
  const expectedFormat = validateImageFilename(filename);
  if (typeof imageData !== "string" || imageData.length > maxBase64Length) {
    throw new Error("Image data is missing or exceeds the 50 MB limit.");
  }

  const dataUriMatch = imageData.match(
    /^data:image\/(png|jpeg|webp);base64,([a-z0-9+/]*={0,2})$/i,
  );
  const encoded = dataUriMatch ? dataUriMatch[2] : imageData;

  if (
    encoded.length === 0 ||
    encoded.length > maxBase64Length ||
    encoded.length % 4 !== 0 ||
    !/^[a-z0-9+/]*={0,2}$/i.test(encoded)
  ) {
    throw new Error("Image data must be valid Base64, optionally with a PNG/JPEG/WebP data URI.");
  }

  const buffer = Buffer.from(encoded, "base64");
  if (buffer.toString("base64") !== encoded) {
    throw new Error("Image data contains invalid Base64 encoding.");
  }
  if (buffer.length > maxImageBytes) {
    throw new Error("Image data exceeds the 50 MB limit.");
  }

  const actualFormat = detectImageFormat(buffer);
  if (actualFormat !== expectedFormat) {
    throw new Error(`The image data is ${actualFormat}, but the filename requires ${expectedFormat}.`);
  }
  if (dataUriMatch && dataUriMatch[1].toLowerCase() !== actualFormat) {
    throw new Error("The data URI media type does not match the image data.");
  }

  return buffer;
}

async function ensureOutputDirectory(outputDirectory) {
  const resolvedDirectory = resolveOutputDirectory(outputDirectory);
  const publicDirectory = path.join(projectRoot, "public");
  const realPublicDirectory = await realpath(publicDirectory);
  if (!samePath(realPublicDirectory, publicDirectory)) {
    throw new Error("The project public directory must not resolve through a symlink or junction.");
  }

  await mkdir(imagesDirectory, { recursive: true });

  const realImagesDirectory = await realpath(imagesDirectory);
  if (!samePath(realImagesDirectory, imagesDirectory)) {
    throw new Error("public/images must not resolve through a symlink or junction.");
  }

  await mkdir(resolvedDirectory, { recursive: true });
  const realOutputDirectory = await realpath(resolvedDirectory);
  if (
    !isWithinDirectory(realImagesDirectory, realOutputDirectory) ||
    !samePath(realOutputDirectory, resolvedDirectory)
  ) {
    throw new Error("Output directories must remain inside public/images and cannot use symlinks.");
  }

  return realOutputDirectory;
}

async function saveImageBuffer(buffer, filename, outputDirectory = defaultOutputDirectory) {
  const format = validateImageFilename(filename);
  if (detectImageFormat(buffer) !== format) {
    throw new Error("Image contents do not match the requested filename extension.");
  }

  const safeDirectory = await ensureOutputDirectory(outputDirectory);
  const filePath = path.join(safeDirectory, filename);
  let fileHandle;

  try {
    fileHandle = await open(filePath, "wx", 0o644);
    await fileHandle.writeFile(buffer);
  } catch (error) {
    if (fileHandle) {
      let cleanupError;
      try {
        await fileHandle.close();
      } catch (closeError) {
        cleanupError = closeError;
      }
      fileHandle = undefined;
      try {
        await unlink(filePath);
      } catch (unlinkError) {
        if (unlinkError?.code !== "ENOENT") {
          cleanupError = cleanupError
            ? new AggregateError([cleanupError, unlinkError], "Could not clean up an incomplete image.")
            : unlinkError;
        }
      }
      if (cleanupError) {
        throw new AggregateError(
          [error, cleanupError],
          "Image saving failed and the incomplete output could not be cleaned up.",
        );
      }
    }

    if (error?.code === "EEXIST") {
      throw new Error(`"${filename}" already exists. Choose a different filename to avoid overwriting it.`);
    }
    throw error;
  } finally {
    await fileHandle?.close();
  }

  const relativePath = path.relative(projectRoot, filePath).split(path.sep).join("/");
  const imagePath = path.relative(imagesDirectory, filePath).split(path.sep).join("/");

  return {
    filename,
    relativePath,
    publicUrl: `/images/${imagePath}`,
    format,
    sizeBytes: buffer.length,
  };
}

async function readSourceImage(sourcePath) {
  if (typeof sourcePath !== "string" || sourcePath.trim() === "") {
    throw new Error("sourcePath must point to an image file inside the project.");
  }

  const candidatePath = path.isAbsolute(sourcePath)
    ? path.resolve(sourcePath)
    : path.resolve(projectRoot, sourcePath);

  if (!isWithinDirectory(projectRoot, candidatePath)) {
    throw new Error("sourcePath must resolve inside the project directory.");
  }

  const realSourcePath = await realpath(candidatePath).catch(() => {
    throw new Error(`Source image not found: ${sourcePath}`);
  });
  if (!isWithinDirectory(projectRoot, realSourcePath) || !samePath(realSourcePath, candidatePath)) {
    throw new Error("Source images must be regular project files, not symlinks.");
  }

  const extension = path.extname(realSourcePath).toLowerCase();
  const format = formatsByExtension.get(extension);
  if (!format) {
    throw new Error("sourcePath must use a PNG, JPEG, or WebP image.");
  }

  const fileInfo = await stat(realSourcePath);
  if (!fileInfo.isFile()) {
    throw new Error("sourcePath must point to a regular image file.");
  }
  if (fileInfo.size > maxImageBytes) {
    throw new Error("Source images must be smaller than 50 MB.");
  }

  const buffer = await readFile(realSourcePath);
  if (detectImageFormat(buffer) !== format) {
    throw new Error("The source image extension does not match its file contents.");
  }

  return { buffer, filename: path.basename(realSourcePath), format };
}

async function listImages(searchTerm = "") {
  let root;
  try {
    root = await realpath(imagesDirectory);
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }

  if (!samePath(root, imagesDirectory)) {
    throw new Error("public/images must not resolve through a symlink or junction.");
  }

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const images = [];

  async function visit(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        await visit(entryPath);
        continue;
      }

      if (!entry.isFile() || !formatsByExtension.has(path.extname(entry.name).toLowerCase())) {
        continue;
      }

      const relativePath = path.relative(projectRoot, entryPath).split(path.sep).join("/");
      if (!normalizedSearch || relativePath.toLowerCase().includes(normalizedSearch)) {
        images.push({
          filename: entry.name,
          relativePath,
          publicUrl: `/images/${path.relative(imagesDirectory, entryPath).split(path.sep).join("/")}`,
        });
      }
    }
  }

  await visit(root);
  return images.sort((first, second) => first.relativePath.localeCompare(second.relativePath));
}

function getImageModel() {
  return process.env.OPENAI_IMAGE_MODEL?.trim() || defaultImageModel;
}

function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY?.trim()) {
    throw new Error("OPENAI_API_KEY is missing. Add it to the project root .env.local file.");
  }

  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY.trim() });
}

function errorText(error) {
  let message = error instanceof Error ? error.message : "An unexpected server error occurred.";
  const apiKey = process.env.OPENAI_API_KEY;
  if (apiKey) message = message.split(apiKey).join("[redacted]");
  return message;
}

function registerTool(server, name, description, inputSchema, handler) {
  server.registerTool(name, { description, inputSchema }, async (input) => {
    try {
      const result = await handler(input);
      return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
    } catch (error) {
      return {
        content: [{ type: "text", text: errorText(error) }],
        isError: true,
      };
    }
  });
}

function createServer() {
  const server = new McpServer({ name: "portfolio-image-tools", version: "1.0.0" });

  registerTool(
    server,
    "generate_image",
    "Calls the billable OpenAI Images API to generate one image. Only invoke when the user explicitly requests image generation.",
    {
      prompt: z.string().trim().min(1).max(32_000),
      filename: filenameSchema,
      size: imageSizeSchema.optional(),
      quality: z.enum(["low", "medium", "high", "xhigh", "max", "auto"]).optional(),
      background: z.enum(["auto", "opaque", "transparent"]).optional(),
    },
    async ({ prompt, filename, size, quality, background }) => {
      const outputFormat = validateImageFilename(filename);
      if (background === "transparent" && outputFormat === "jpeg") {
        throw new Error("Transparent backgrounds require a .png or .webp filename.");
      }

      const model = getImageModel();
      const response = await getOpenAIClient().images.generate({
        model,
        prompt,
        output_format: outputFormat,
        ...(size ? { size } : {}),
        ...(quality ? { quality } : {}),
        ...(background ? { background } : {}),
      });

      const imageData = response.data?.[0]?.b64_json;
      if (!imageData) throw new Error("OpenAI returned no image data.");

      const buffer = decodeImageData(imageData, filename);
      const saved = await saveImageBuffer(buffer, filename);
      return {
        ...saved,
        model,
        size: size ?? "auto",
        quality: quality ?? "auto",
        background: background ?? "auto",
      };
    },
  );

  registerTool(
    server,
    "edit_image",
    "Calls the billable OpenAI Images API to edit a project image. It always saves a new file and never replaces the source.",
    {
      sourcePath: z.string().trim().min(1).max(4096),
      prompt: z.string().trim().min(1).max(32_000),
      filename: filenameSchema,
      quality: z.enum(["low", "medium", "high", "xhigh", "max", "auto"]).optional(),
    },
    async ({ sourcePath, prompt, filename, quality }) => {
      const source = await readSourceImage(sourcePath);
      const outputFormat = validateImageFilename(filename);
      const model = getImageModel();
      const response = await getOpenAIClient().images.edit({
        model,
        image: await toFile(source.buffer, source.filename, {
          type: `image/${source.format}`,
        }),
        prompt,
        output_format: outputFormat,
        ...(quality ? { quality } : {}),
      });

      const imageData = response.data?.[0]?.b64_json;
      if (!imageData) throw new Error("OpenAI returned no edited image data.");

      const buffer = decodeImageData(imageData, filename);
      const saved = await saveImageBuffer(buffer, filename);
      return {
        ...saved,
        model,
        sourcePath,
        quality: quality ?? "auto",
      };
    },
  );

  registerTool(
    server,
    "save_image",
    "Saves supplied Base64 image data as a new PNG, JPEG, or WebP file. The destination must be inside public/images; existing files are never overwritten.",
    {
      imageData: z.string().min(1).max(maxBase64Length),
      filename: filenameSchema,
      outputDirectory: z.string().trim().min(1).max(4096).optional(),
    },
    async ({ imageData, filename, outputDirectory }) => {
      const buffer = decodeImageData(imageData, filename);
      return saveImageBuffer(buffer, filename, outputDirectory);
    },
  );

  registerTool(
    server,
    "list_images",
    "Lists PNG, JPEG, and WebP files under public/images, optionally filtered by filename or relative path.",
    { searchTerm: z.string().trim().max(200).optional() },
    async ({ searchTerm }) => ({
      images: await listImages(searchTerm ?? ""),
      directory: defaultOutputDirectory,
    }),
  );

  return server;
}

export {
  decodeImageData,
  detectImageFormat,
  createServer,
  resolveOutputDirectory,
  validateImageFilename,
};
