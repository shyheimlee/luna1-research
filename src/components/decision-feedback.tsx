"use client";

import { useRef } from "react";
import { ValidatedContactForm } from "./validated-contact-form";
import styles from "./decision-lab.module.css";

export function DecisionFeedback() {
  const dialog = useRef<HTMLDialogElement>(null);
  return <div className={styles.invitation}>
    <p>Have a different decision or feedback? Share your perspective.</p>
    <button type="button" className={styles.trigger} onClick={() => dialog.current?.showModal()}>Share a decision or feedback</button>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="feedback-title">
      <div className={styles.dialogHeader}><h2 id="feedback-title">Share your perspective</h2><button type="button" onClick={() => dialog.current?.close()} aria-label="Close feedback dialog">Close ×</button></div>
      <p>Your message is sent privately through the Luna1 contact form. Please do not include confidential information.</p>
      <ValidatedContactForm defaultSubject="Decision Lab feedback" messageLabel="Your answer or feedback" submitLabel="Send feedback" />
    </dialog>
  </div>;
}
