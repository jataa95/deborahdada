"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";
import { bySlug, works } from "@/content/works";

const kinds = ["An original", "A print", "A commission", "A mural"];

export function ContactForm({ preset }: { preset?: string }) {
  const [kind, setKind] = useState(kinds[0]);
  const [painting, setPainting] = useState(preset ? (bySlug(preset)?.title ?? "") : "");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  const aboutPainting = kind === "An original" || kind === "A print";
  const message = [
    `Hello Deborah${name.trim() ? `, I'm ${name.trim()}` : ""}.`,
    `I'm interested in ${kind.toLowerCase()}${aboutPainting && painting ? `: "${painting}"` : ""}.`,
    note.trim(),
  ]
    .filter(Boolean)
    .join(" ");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const tab = window.open("", "_blank");
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
    if (tab) {
      tab.opener = null;
      tab.location.href = site.instagramDM;
    }
  }

  return (
    <form className="form" onSubmit={send}>
      <fieldset>
        <legend>I&rsquo;m interested in</legend>
        <div className="choices">
          {kinds.map((k) => (
            <label key={k}>
              <input type="radio" name="kind" checked={kind === k} onChange={() => setKind(k)} />
              <span>{k}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {aboutPainting && (
        <label className="field">
          Which painting
          <select value={painting} onChange={(e) => setPainting(e.target.value)}>
            <option value="">Not sure yet</option>
            {works.map((w) => (
              <option key={w.slug}>{w.title}</option>
            ))}
          </select>
        </label>
      )}
      <label className="field">
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
      </label>
      <label className="field">
        Anything she should know
        <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} />
      </label>
      <div className="field">
        <span id="preview">Your message</span>
        <p className="preview" aria-labelledby="preview">
          {message}
        </p>
      </div>
      <button type="submit" className="action">
        Copy and open Instagram
      </button>
      <p className="form-status" role="status">
        {status === "copied" && "Message copied. Paste it into the Instagram chat to send it."}
        {status === "manual" && "Your browser blocked copying. Select the message above and paste it into the Instagram chat."}
      </p>
    </form>
  );
}

export function PresetContactForm() {
  const preset = useSearchParams().get("painting") ?? undefined;
  return <ContactForm key={preset} preset={preset} />;
}
