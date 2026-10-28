"use client";

import { useState } from "react";
import { useForm } from "./useForm";

const field =
  "mt-1 w-full rounded-sm border-2 border-ink/20 bg-cream px-3 py-2.5 text-ink outline-none focus:border-rose-deep";
const label = "display text-[17px] text-ink";
const button =
  "display rounded-sm bg-rose-deep px-7 py-3 text-[20px] text-cream transition-colors hover:bg-ink disabled:opacity-60";

function Done({ children }: { children: React.ReactNode }) {
  return <p className="border-l-4 border-rose bg-cream p-5 text-[1.05rem] leading-relaxed text-ink/85">{children}</p>;
}

export function PrayerForm() {
  const { submit, status, error } = useForm("prayer");
  const [wantsCall, setWantsCall] = useState(false);

  if (status === "sent")
    return <Done>Thank you. {wantsCall ? "Someone will call you." : "We are praying."}</Done>;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit({
          request: f.get("request"),
          name: f.get("name"),
          contact: f.get("contact"),
          confidential: f.get("confidential") === "on",
          wantsCall: f.get("wantsCall") === "on",
          website: f.get("website"),
        });
      }}
      className="space-y-5"
    >
      <div>
        <label className={label} htmlFor="p-request">
          What can we pray about?
        </label>
        <textarea id="p-request" name="request" rows={5} required className={field} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="p-name">
            Your name <span className="text-ink/50">(optional)</span>
          </label>
          <input id="p-name" name="name" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="p-contact">
            Phone or email <span className="text-ink/50">(optional)</span>
          </label>
          <input id="p-contact" name="contact" className={field} />
        </div>
      </div>
      <label className="flex items-start gap-3 text-ink/85">
        <input type="checkbox" name="confidential" className="mt-1.5 h-4 w-4 accent-[#8e2b26]" />
        <span>Keep this between me and the pastor</span>
      </label>
      <label className="flex items-start gap-3 text-ink/85">
        <input
          type="checkbox"
          name="wantsCall"
          onChange={(e) => setWantsCall(e.currentTarget.checked)}
          className="mt-1.5 h-4 w-4 accent-[#8e2b26]"
        />
        <span>I would like someone to call me</span>
      </label>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {error && <p className="text-rose-deep">{error}</p>}
      <button type="submit" className={button} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send the request"}
      </button>
    </form>
  );
}

export function ContactForm() {
  const { submit, status, error } = useForm("contact");

  if (status === "sent") return <Done>Thank you — we have your message and we will be in touch.</Done>;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit({
          name: f.get("name"),
          email: f.get("email"),
          phone: f.get("phone"),
          topic: f.get("topic"),
          message: f.get("message"),
          website: f.get("website"),
        });
      }}
      className="space-y-5"
    >
      <div>
        <label className={label} htmlFor="c-name">
          Your name
        </label>
        <input id="c-name" name="name" required className={field} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="c-email">
            Email
          </label>
          <input id="c-email" name="email" type="email" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="c-phone">
            Phone
          </label>
          <input id="c-phone" name="phone" className={field} />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="c-topic">
          What is it about?
        </label>
        <select id="c-topic" name="topic" defaultValue="" className={field}>
          <option value="">Choose one</option>
          <option>Visiting on Sunday</option>
          <option>The revival</option>
          <option>The food pantry</option>
          <option>Giving</option>
          <option>Something else</option>
        </select>
      </div>
      <div>
        <label className={label} htmlFor="c-message">
          Message
        </label>
        <textarea id="c-message" name="message" rows={5} required className={field} />
      </div>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {error && <p className="text-rose-deep">{error}</p>}
      <button type="submit" className={button} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send the message"}
      </button>
    </form>
  );
}
