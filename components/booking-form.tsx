"use client";

import {FormEvent, startTransition, useState} from "react";

type BookingState = {
  status: "idle" | "success" | "error";
  message: string;
};

const initialState: BookingState = {status: "idle", message: ""};

export function BookingForm() {
  const [state, setState] = useState<BookingState>(initialState);
  const [isPending, setIsPending] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsPending(true);
    setState(initialState);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          fullName: String(formData.get("fullName") ?? ""),
          email: String(formData.get("email") ?? ""),
          phone: String(formData.get("phone") ?? ""),
          appointmentType: String(formData.get("appointmentType") ?? ""),
          urgency: String(formData.get("urgency") ?? ""),
          preferredTime: String(formData.get("preferredTime") ?? ""),
          notes: String(formData.get("notes") ?? ""),
          callbackRequested: formData.get("callbackRequested") === "on",
          whatsappOk: formData.get("whatsappOk") === "on",
        }),
      });

      const payload = (await response.json()) as {ok?: boolean; message?: string};

      if (!response.ok || !payload.ok) {
        throw new Error(payload.message ?? "Booking request failed.");
      }

      form.reset();
      startTransition(() => {
        setState({
          status: "success",
          message: payload.message ?? "Booking request received.",
        });
      });
    } catch (error) {
      startTransition(() => {
        setState({
          status: "error",
          message: error instanceof Error ? error.message : "Booking request failed.",
        });
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form className="booking-form" onSubmit={onSubmit}>
      <div className="booking-grid">
        <label>
          Full name
          <input name="fullName" type="text" placeholder="Alex Morgan" required />
        </label>
        <label>
          Email
          <input name="email" type="email" placeholder="alex@email.com" required />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" placeholder="07123 456789" required />
        </label>
        <label>
          Appointment type
          <select name="appointmentType" defaultValue="Cosmetic consultation" required>
            <option>Cosmetic consultation</option>
            <option>Invisalign consultation</option>
            <option>Whitening consultation</option>
            <option>Smile makeover consultation</option>
            <option>Restorative consultation</option>
            <option>Implants consultation</option>
            <option>Emergency appointment</option>
            <option>New patient examination</option>
          </select>
        </label>
        <label>
          Urgency
          <select name="urgency" defaultValue="Within the next 2 weeks" required>
            <option>Today or tomorrow</option>
            <option>Within the next week</option>
            <option>Within the next 2 weeks</option>
            <option>I am just exploring options</option>
          </select>
        </label>
        <label>
          Preferred time
          <select name="preferredTime" defaultValue="Weekday daytime" required>
            <option>Weekday daytime</option>
            <option>Weekday afternoon</option>
            <option>Weekday evening</option>
            <option>Saturday if available</option>
            <option>Need a call to decide</option>
          </select>
        </label>
      </div>

      <label>
        Notes
        <textarea
          name="notes"
          placeholder="Tell the clinic what you want to improve, whether this is urgent, and if you would like a call-back."
          required
        />
      </label>

      <div className="booking-checks">
        <label className="check-row">
          <input name="callbackRequested" type="checkbox" />
          Please arrange a call-back
        </label>
        <label className="check-row">
          <input name="whatsappOk" type="checkbox" />
          WhatsApp is okay for follow-up
        </label>
      </div>

      <button className="button" type="submit" disabled={isPending}>
        {isPending ? "Sending..." : "Request booking"}
      </button>

      {state.status !== "idle" ? (
        <p className={`form-status form-status-${state.status}`}>{state.message}</p>
      ) : null}
    </form>
  );
}
