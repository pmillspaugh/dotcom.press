"use client";

import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import styles from "./Signup.module.css";

export default function Signup() {
  return (
    <form
      action="https://buttondown.com/api/emails/embed-subscribe/dot-com-press"
      method="post"
      className={styles.signup}
    >
      <VisuallyHidden>
        <label htmlFor="email">Email</label>
      </VisuallyHidden>
      <input
        type="email"
        name="email"
        id="email"
        required
        placeholder="you@cool.email"
      />
      <button type="submit">signup.now</button>
    </form>
  );
}
