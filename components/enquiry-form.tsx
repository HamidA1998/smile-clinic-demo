"use client";

import {FormEvent, startTransition, useState} from "react";

type EnquiryFormProps = {
  buttonLabel?: string;
};

type SubmitState = {
  status: "idle" | "success" | "error";
  message: string;
};

const initialState: SubmitState = {
  status: "idle",
  message: "",
};

export function EnquiryForm({buttonLabel = "Request consultation"}: EnquiryFormProps) {
  const [submitState, setSubmitState] = useState<SubmitState>(initialState);
  const [isPending, setIsPending] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsPending(true);
    setSubmitState(initialState);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          message: String(formData.get("message") ?? ""),
        }),
      });

      const payload = (await response.json()) as {ok?: boolean; message?: string};

      if (!response.ok || !payload.ok) {
        throw new Error(payload.message ?? "Something went wrong while sending your enquiry.");
      }

      form.reset();
      startTransition(() => {
        setSubmitState({
          status: "success",
          message: payload.message ?? "Thanks. The clinic team will be in touch shortly.",
        });
      });
    } catch (error) {
      startTransition(() => {
        setSubmitState({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Something went wrong while sending your enquiry.",
        });
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form className="contact-form reveal" onSubmit={onSubmit}>
      <label>
        Full name
        <input name="name" type="text" placeholder="Alex Morgan" required />
      </label>
      <label>
        Email
        <input name="email" type="email" placeholder="alex@email.com" required />
      </label>
      <label>
        Message
        <textarea
          name="message"
          placeholder="I would like to explore the best options for my smile and book the right consultation."
          required
        />
      </label>
      <button className="button" type="submit" disabled={isPending}>
        {isPending ? "Sending..." : buttonLabel}
      </button>
      {submitState.status !== "idle" ? (
        <p className={`form-status form-status-${submitState.status}`}>{submitState.message}</p>
      ) : null}
    </form>
  );
}
