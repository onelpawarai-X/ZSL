export default {
  name: "zsl-presentation",
  framework: "static",
  runtime: "static",
  build: {
    command: "rm -rf dist && mkdir -p dist && cp -r presentation/. dist/",
    outDir: "dist",
  },
  preview: {
    command: "python3 -m http.server 5173 --directory presentation",
    port: 5173,
  },
};
