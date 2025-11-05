import libre from "libreoffice-convert";
import { promisify } from "util";
import fs from "fs";
import path from "path";

const libreConvert = promisify(libre.convert);

export async function convertDocxToPdf(
  inputPath: string,
  outputPath: string
): Promise<string> {
  try {
    if (!fs.existsSync(inputPath)) {
      throw new Error(`Input file not found: ${inputPath}`);
    }

    const inputBuffer = await fs.promises.readFile(inputPath);
    
    console.log(`🔄 Converting to PDF: ${inputPath}`);
    const pdfBuffer = await libreConvert(inputBuffer, ".pdf", undefined);
    
    if (!pdfBuffer || pdfBuffer.length === 0) {
      throw new Error("PDF conversion produced empty buffer");
    }

    await fs.promises.writeFile(outputPath, pdfBuffer);
    
    if (!fs.existsSync(outputPath)) {
      throw new Error(`PDF file was not created: ${outputPath}`);
    }
    
    console.log(`✅ PDF converted successfully: ${outputPath}`);
    return outputPath;
  } catch (error: any) {
    console.error("❌ Error converting to PDF:", error);
    throw new Error(`PDF conversion failed: ${error.message || error}`);
  }
}

export function generatePdfPath(originalFilePath: string): string {
  const dir = path.dirname(originalFilePath);
  const ext = path.extname(originalFilePath);
  const basename = path.basename(originalFilePath, ext);
  return path.join(dir, `${basename}.pdf`);
}
