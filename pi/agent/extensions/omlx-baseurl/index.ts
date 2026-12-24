import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  const baseUrl = process.env["OMLX_BASE_URL"] || "http://localhost:8000/v1";

  console.log(`oMLX baseUrl: ${baseUrl} (this is not the actual model used).`);

  pi.registerProvider("omlx", { baseUrl });
}
