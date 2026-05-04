"use client";

import { useMemo, useState } from "react";

type Language = "python" | "cpp" | "java" | "web";

const languageOptions: Array<{ label: string; value: Language; extension: string }> = [
  { label: "Python", value: "python", extension: "py" },
  { label: "C++", value: "cpp", extension: "cpp" },
  { label: "Java", value: "java", extension: "java" },
  { label: "Web Development", value: "web", extension: "html" },
];

const starterCode: Record<Language, string> = {
  python: `print("Hello from Udaan Workspace!")\nprint("Ready to build today?")`,
  cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello from Udaan Workspace!" << endl;\n  return 0;\n}`,
  java: `class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello from Udaan Workspace!");\n  }\n}`,
  web: `<h1>Hello from Udaan Workspace!</h1>\n<p>Edit this HTML and press Run to preview it.</p>\n<button>Start Building</button>`,
};

function readPrintedOutput(language: Language, code: string) {
  if (language === "python") {
    const matches = [...code.matchAll(/print\((["'`])([\s\S]*?)\1\)/g)].map((match) => match[2]);
    return matches.length ? matches.join("\n") : "Program ran. Add print(\"message\") to show output.";
  }

  if (language === "cpp") {
    const matches = [...code.matchAll(/cout\s*<<\s*(["'`])([\s\S]*?)\1/g)].map((match) => match[2]);
    return matches.length ? matches.join("\n") : "Program ran. Add cout << \"message\" to show output.";
  }

  if (language === "java") {
    const matches = [...code.matchAll(/System\.out\.println\((["'`])([\s\S]*?)\1\)/g)].map((match) => match[2]);
    return matches.length ? matches.join("\n") : "Program ran. Add System.out.println(\"message\") to show output.";
  }

  return "";
}

export default function StudentWorkspace() {
  const [language, setLanguage] = useState<Language>("python");
  const [code, setCode] = useState(starterCode.python);
  const [files, setFiles] = useState(["main.py"]);
  const [activeFile, setActiveFile] = useState("main.py");
  const [output, setOutput] = useState("Select a language, write code, then press Run.");
  const [preview, setPreview] = useState("");

  const selectedLanguage = useMemo(
    () => languageOptions.find((item) => item.value === language) ?? languageOptions[0],
    [language],
  );

  function changeLanguage(nextLanguage: Language) {
    const nextOption = languageOptions.find((item) => item.value === nextLanguage) ?? languageOptions[0];
    const nextFile = `main.${nextOption.extension}`;
    setLanguage(nextLanguage);
    setCode(starterCode[nextLanguage]);
    setActiveFile(nextFile);
    setFiles((current) => (current.includes(nextFile) ? current : [nextFile, ...current]));
    setOutput("Ready to run.");
    setPreview("");
  }

  function createFile() {
    const baseName = selectedLanguage.value === "web" ? "index" : "main";
    const nextFile = `${baseName}-${files.length + 1}.${selectedLanguage.extension}`;
    setFiles((current) => [nextFile, ...current]);
    setActiveFile(nextFile);
    setCode(starterCode[language]);
    setOutput(`${nextFile} created.`);
    setPreview("");
  }

  function runCode() {
    if (language === "web") {
      setPreview(code);
      setOutput("Preview updated successfully.");
      return;
    }

    setPreview("");
    setOutput(readPrintedOutput(language, code));
  }

  return (
    <section className="grid min-h-[680px] gap-5 xl:grid-cols-[260px_1fr_360px]">
      <aside className="rounded-[28px] border border-outline-variant/60 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-label-caps text-[11px] uppercase tracking-[0.14em] text-primary">Files</p>
            <h2 className="mt-1 font-h3 text-xl font-bold text-on-surface">Project Area</h2>
          </div>
          <button
            aria-label="Create file"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-container text-on-primary-container transition hover:bg-primary-fixed-dim"
            onClick={createFile}
            type="button"
          >
            <span className="material-symbols-outlined text-xl">add</span>
          </button>
        </div>

        <label className="mt-6 block">
          <span className="font-label-caps text-[11px] uppercase tracking-[0.12em] text-on-surface-variant">
            Language
          </span>
          <select
            className="mt-2 h-12 w-full rounded-2xl border-outline-variant bg-surface-container-lowest px-4 font-body-md text-sm text-on-surface focus:border-primary focus:ring-primary"
            onChange={(event) => changeLanguage(event.target.value as Language)}
            value={language}
          >
            {languageOptions.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <div className="mt-7 space-y-3">
          {files.map((file) => (
            <button
              className={`flex h-12 w-full items-center gap-3 rounded-2xl px-4 text-left font-body-md text-sm font-semibold transition ${
                activeFile === file
                  ? "bg-primary-fixed text-on-primary-fixed"
                  : "bg-[#f7f3f2] text-on-surface-variant hover:bg-surface-container"
              }`}
              key={file}
              onClick={() => setActiveFile(file)}
              type="button"
            >
              <span className="material-symbols-outlined text-xl">description</span>
              <span className="truncate">{file}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-3xl bg-[#f7f3f2] p-4">
          <p className="font-label-caps text-[11px] uppercase tracking-[0.12em] text-primary">Workspace Tip</p>
          <p className="mt-2 font-body-md text-sm leading-6 text-secondary">
            Create files, choose a language, and run small examples from the editor.
          </p>
        </div>
      </aside>

      <section className="flex min-h-[620px] flex-col rounded-[28px] border border-outline-variant/60 bg-[#181818] shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined text-xl">code</span>
            </span>
            <div>
              <p className="font-label-caps text-[11px] uppercase tracking-[0.12em] text-primary-container">
                Coding Workspace
              </p>
              <h2 className="font-h3 text-xl font-bold text-white">{activeFile}</h2>
            </div>
          </div>

          <button
            className="flex h-12 items-center gap-2 rounded-full bg-[#2f9e44] px-6 font-h3 text-sm font-bold text-white transition hover:bg-[#25873a]"
            onClick={runCode}
            type="button"
          >
            <span className="material-symbols-outlined text-xl">play_arrow</span>
            Run
          </button>
        </div>

        <textarea
          className="min-h-[540px] flex-1 resize-none border-0 bg-[#181818] p-6 font-mono text-sm leading-7 text-[#f6f0e8] outline-none focus:ring-0"
          onChange={(event) => setCode(event.target.value)}
          spellCheck={false}
          value={code}
        />
      </section>

      <aside className="flex min-h-[620px] flex-col rounded-[28px] border border-outline-variant/60 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-label-caps text-[11px] uppercase tracking-[0.14em] text-primary">Output</p>
            <h2 className="mt-1 font-h3 text-xl font-bold text-on-surface">Run Result</h2>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-fixed text-primary">
            <span className="material-symbols-outlined text-xl">terminal</span>
          </span>
        </div>

        <pre className="mt-6 min-h-44 whitespace-pre-wrap rounded-3xl bg-[#161616] p-5 font-mono text-sm leading-6 text-[#f6f0e8]">
          {output}
        </pre>

        {language === "web" && (
          <div className="mt-5 flex flex-1 flex-col">
            <p className="mb-3 font-label-caps text-[11px] uppercase tracking-[0.12em] text-on-surface-variant">
              Web Preview
            </p>
            <iframe
              className="min-h-[300px] flex-1 rounded-3xl border border-outline-variant bg-white"
              sandbox=""
              srcDoc={preview || "<p style='font-family: Arial; padding: 20px; color: #666;'>Press Run to preview your HTML.</p>"}
              title="Web development preview"
            />
          </div>
        )}
      </aside>
    </section>
  );
}
