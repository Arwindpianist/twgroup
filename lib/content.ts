import { readFileSync } from "fs"
import { join } from "path"

export interface ServiceContent {
  title: string
  description: string
  content: string
  features?: string[]
  useCases?: string[]
}

export function getContent(filePath: string): string {
  if (typeof window !== "undefined") {
    // Client-side: return empty, content should be loaded server-side
    return ""
  }
  const fullPath = join(process.cwd(), "content", filePath)
  try {
    return readFileSync(fullPath, "utf-8")
  } catch (error) {
    console.error(`Error reading content file: ${filePath}`, error)
    return ""
  }
}

export function parseMarkdown(content: string): ServiceContent {
  if (!content) {
    return {
      title: "",
      description: "",
      content: "",
    }
  }

  const lines = content.split("\n")
  const result: ServiceContent = {
    title: "",
    description: "",
    content: "",
  }

  let currentSection = ""
  let features: string[] = []
  let useCases: string[] = []
  let descriptionLines: string[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (line.startsWith("# ")) {
      result.title = line.replace("# ", "").trim()
    } else if (line.startsWith("## Overview")) {
      currentSection = "overview"
    } else if (line.startsWith("## Description")) {
      currentSection = "description"
    } else if (line.startsWith("## Key Features")) {
      currentSection = "features"
    } else if (line.startsWith("## Use Cases")) {
      currentSection = "useCases"
    } else if (line.startsWith("- ")) {
      const item = line.replace("- ", "").trim()
      if (currentSection === "features") {
        features.push(item)
      } else if (currentSection === "useCases") {
        useCases.push(item)
      }
    } else if (line.trim() && currentSection === "overview") {
      result.description = line.trim()
    } else if (line.trim() && currentSection === "description") {
      descriptionLines.push(line.trim())
    }
  }

  result.content = descriptionLines.join("\n\n")

  if (features.length > 0) {
    result.features = features
  }
  if (useCases.length > 0) {
    result.useCases = useCases
  }

  return result
}

