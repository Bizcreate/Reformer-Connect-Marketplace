// ================================
// File: .eslintrc.cjs  (new)
// ================================
module.exports = {
    extends: ["next/core-web-vitals", "eslint:recommended"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/Instructor Connect|pilates|Microformer|Megaformer/]",
          message:
            "Use Pilates Connect language and Pilates equipment names (Reformer, Cadillac, Chair, Mat, Tower, Wunda).",
        },
      ],
    },
  }
  