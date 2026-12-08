"use client";

import { useState, useSyncExternalStore } from "react";
import { Icon } from "./Icon";

interface Props {
  /** Path on this site to share, e.g. "/brochure?plans=the-elm". */
  path: string;
  title: string;
  emailSubject: string;
  /** Text placed before the link in emails and messages. */
  message: string;
  showPrint?: boolean;
}

const noop = () => () => {};

/** Copy, email, text, share and print actions for a page on this site. */
export function ShareActions({ path, title, emailSubject, message, showPrint = false }: Props) {
  const [status, setStatus] = useState("");
  const canShare = useSyncExternalStore(noop, () => typeof navigator.share === "function", () => false);
  const link = () => `${window.location.origin}${path}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link());
      setStatus("Link copied.");
    } catch {
      setStatus(`Copy this link: ${link()}`);
    }
  };
  const email = () => { window.location.href = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(`${message}\n\n${link()}`)}`; };
  const text = () => { window.location.href = `sms:?&body=${encodeURIComponent(`${message} ${link()}`)}`; };
  const share = () => { navigator.share({ title, text: message, url: link() }).catch(() => {}); };

  return (
    <div className="share">
      <div className="opts">
        <button type="button" className="btn ol" onClick={copy}><Icon name="copy" />Copy link</button>
        <button type="button" className="btn ol" onClick={email}><Icon name="mail" />Email</button>
        <button type="button" className="btn ol" onClick={text}><Icon name="msg" />Text message</button>
        {canShare && <button type="button" className="btn ol" onClick={share}><Icon name="share" />Share</button>}
        {showPrint && <button type="button" className="btn" onClick={() => window.print()}><Icon name="print" />Print or save as PDF</button>}
      </div>
      <p className="small mut" role="status" aria-live="polite">{status}</p>
    </div>
  );
}
