# Lovable source snapshot

This directory contains the source files exported from the AstraLink Lovable project.

- Source project: https://lovable.dev/projects/b96ad872-b9f7-47f9-9724-8dffadeb6a71
- Source ref: HEAD at import time
- Original stack: TanStack Start, Vite, React, TypeScript, Tailwind CSS v4
- The main repository application remains in its existing Next.js structure.

This is an isolated source snapshot under `lovable-source/`. It intentionally does not replace root configuration, routes, dependencies, Supabase code, or application files. The TanStack app is not wired into the Next.js runtime yet; its components and design can now be ported into the main app without losing the original source.
