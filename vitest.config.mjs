import { defineConfig } from "vitest/config";

export default defineConfig({
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  test: {
    allowOnly: true,
    environment: "jsdom",
    reporters: ["default", "junit"],
    outputFile: {
      junit: "junit.xml",
    },
    globals: true,
    environmentOptions: {
      jsdom: {
        url: "http://localhost/",
      },
    },
    coverage: {
      enabled: true,
      provider: "istanbul",
      reportsDirectory: "coverage",
      reporter: ["text", "cobertura"],
    },
    include: [
      "**/*.{test,spec}.?(c|m)[jt]s?(x)",
      "**/__tests__/**/*.[jt]s?(x)",
    ],
  },
});
