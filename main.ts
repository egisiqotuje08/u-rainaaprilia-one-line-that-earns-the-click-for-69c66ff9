import { writeFileSync, mkdirSync } from "node:fs";

const line = "Your 14 MB PDF just bounced off the email limit again. fasthan.com squeezes it under 2 MB in seconds, in your browser, free, no signup. Photos too. Now hit send.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
