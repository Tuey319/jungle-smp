import type { NextConfig } from "next";

// turbopack.root: stops Next from picking up lockfiles in parent folders.
const config: NextConfig = { turbopack: { root: import.meta.dirname } };
export default config;
