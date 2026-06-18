import {
  Bot,
  CalendarDays,
  CheckCircle2,
  Clock3,
  IndianRupee,
  Laptop,
  Loader2,
  Mail,
  Phone,
  Rocket,
  Sparkles,
  User,
  Users
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type FormValues = {
  name: string;
  email: string;
  phone: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const details = [
  { label: "Age Group", value: "8-14 Years", icon: Users },
  { label: "Duration", value: "4 Weeks", icon: Clock3 },
  { label: "Mode", value: "Online", icon: Laptop },
  { label: "Fee", value: "₹2,999", icon: IndianRupee },
  { label: "Start Date", value: "15 July 2026", icon: CalendarDays }
];

const outcomes = [
  "Build simple AI-powered projects using beginner-friendly visual tools.",
  "Understand sensors, motors, and robotics logic through guided activities.",
  "Create and test automation workflows for real-world kid-safe scenarios.",
  "Learn problem-solving, debugging, and design thinking habits.",
  "Present a final mini robot or AI concept with confidence."
];

const faqs = [
  {
    question: "Does my child need prior coding experience?",
    answer:
      "No. The workshop starts from fundamentals and uses age-appropriate tools so beginners can follow along comfortably."
  },
  {
    question: "What device is required for the online classes?",
    answer:
      "A laptop or desktop with a stable internet connection is recommended. A tablet may work for viewing, but project work is easier on a computer."
  },
  {
    question: "Will students receive project support?",
    answer:
      "Yes. Each session includes guided practice, instructor feedback, and time for questions while students build their mini projects."
  }
];

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: ""
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (digits.length < 8 || digits.length > 15) {
    errors.phone = "Enter a valid phone number.";
  }

  return errors;
}

export function App() {
  const [formValues, setFormValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm(formValues);
    setErrors(nextErrors);
    setMessage("");

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formValues)
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Unable to submit enquiry.");
      }

      setStatus("success");
      setMessage(result.message || "Thanks! We will contact you soon.");
      setFormValues(initialValues);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setFormValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  return (
    <main className="min-h-screen bg-cloud text-ink">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a className="flex items-center gap-2 font-extrabold text-2xl" href="#top" aria-label="Kidrove workshop home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-mango text-white shadow-md">
            <Rocket size={22} aria-hidden="true" />
          </span>
          Kidrove
        </a>
        <a
          href="#registration"
          className="rounded-full bg-coral px-5 py-3 text-sm font-bold text-white shadow-lg shadow-coral/20 transition hover:-translate-y-0.5 hover:bg-[#fb5252] focus:outline-none focus:ring-4 focus:ring-coral/30"
        >
          Enroll Now
        </a>
      </nav>

      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-12 h-28 bg-white/70" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-8 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:pb-20 lg:pt-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-aqua shadow-sm">
              <Sparkles size={16} aria-hidden="true" />
              Summer workshop for young inventors
            </span>
            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-ink sm:text-5xl lg:text-6xl">
              AI & Robotics Summer Workshop
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-650">
              A hands-on online program where kids explore artificial intelligence, robotics, coding logic, and creative problem-solving by building projects they can proudly present.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#registration"
                className="inline-flex items-center justify-center rounded-full bg-coral px-7 py-4 text-base font-extrabold text-white shadow-xl shadow-coral/20 transition hover:-translate-y-0.5 hover:bg-[#fb5252] focus:outline-none focus:ring-4 focus:ring-coral/30"
              >
                Enroll Now
              </a>
              <a
                href="#details"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-base font-extrabold text-ink shadow-md transition hover:-translate-y-0.5 hover:text-aqua focus:outline-none focus:ring-4 focus:ring-aqua/25"
              >
                View Details
              </a>
            </div>
          </div>

          <div className="relative min-h-[360px]">
            <div className="absolute inset-0 rounded-[2rem] bg-mango/25 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] bg-white p-5 shadow-kidrove">
              <div className="rounded-[1.5rem] bg-[#e9f9ff] p-5">
                <div className="grid gap-4 sm:grid-cols-[0.95fr_1.05fr]">
                  <div className="rounded-3xl bg-white p-5 shadow-sm">
                    <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-aqua text-white">
                      <Bot size={34} aria-hidden="true" />
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 w-28 rounded-full bg-mango" />
                      <div className="h-3 w-20 rounded-full bg-coral" />
                      <div className="h-3 w-24 rounded-full bg-aqua" />
                    </div>
                    <div className="mt-6 grid grid-cols-3 gap-2">
                      {["AI", "Bot", "Code"].map((item) => (
                        <span key={item} className="rounded-2xl bg-cloud px-2 py-3 text-center text-xs font-black text-ink">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-4">
                    <div className="rounded-3xl bg-ink p-5 text-white">
                      <p className="text-xs font-bold uppercase tracking-wider text-mango">Live online</p>
                      <p className="mt-2 text-3xl font-black">4 weeks</p>
                      <p className="mt-2 text-sm text-white/75">Interactive sessions, projects, and feedback.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-3xl bg-mango p-4 font-black text-white">Ages 8-14</div>
                      <div className="rounded-3xl bg-coral p-4 font-black text-white">₹2,999</div>
                    </div>
                    <div className="rounded-3xl bg-white p-4 shadow-sm">
                      <div className="flex items-center gap-2 text-sm font-black text-aqua">
                        <CheckCircle2 size={18} aria-hidden="true" />
                        Final showcase included
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="details" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-wider text-coral">Workshop details</p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">Everything parents need to know</h2>
            </div>
            <p className="max-w-xl text-slate-600">
              Built for curious kids who want to turn big ideas into working prototypes.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {details.map(({ label, value, icon: Icon }) => (
              <article key={label} className="rounded-2xl border border-slate-100 bg-cloud p-5 shadow-sm">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-white text-aqua shadow-sm">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-slate-500">{label}</p>
                <p className="mt-1 text-xl font-black">{value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-wider text-aqua">Learning outcomes</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">Skills kids will build</h2>
            <p className="mt-4 text-slate-600">
              Every activity is designed to feel playful while building the foundations behind modern AI and robotics.
            </p>
          </div>
          <div className="grid gap-3">
            {outcomes.map((outcome) => (
              <div key={outcome} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm">
                <CheckCircle2 className="mt-0.5 shrink-0 text-aqua" size={22} aria-hidden="true" />
                <p className="font-semibold leading-7">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-black uppercase tracking-wider text-coral">FAQ</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">Common parent questions</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {faqs.map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-slate-100 bg-cloud p-6">
                <h3 className="text-lg font-black">{faq.question}</h3>
                <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="registration" className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-3xl bg-ink p-7 text-white shadow-kidrove">
            <p className="text-sm font-black uppercase tracking-wider text-mango">Registration</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Save your child’s spot</h2>
            <p className="mt-4 leading-7 text-white/75">
              Seats are limited for the July batch so every student gets enough attention during project work and Q&A.
            </p>
            <div className="mt-7 space-y-3 text-sm font-bold">
              <p>Start Date: 15 July 2026</p>
              <p>Mode: Online live sessions</p>
              <p>Fee: ₹2,999</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-5 shadow-kidrove sm:p-7" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="name"
                label="Name"
                value={formValues.name}
                error={errors.name}
                icon={User}
                onChange={(value) => updateField("name", value)}
              />
              <Field
                id="email"
                label="Email"
                type="email"
                value={formValues.email}
                error={errors.email}
                icon={Mail}
                onChange={(value) => updateField("email", value)}
              />
              <div className="sm:col-span-2">
                <Field
                  id="phone"
                  label="Phone Number"
                  type="tel"
                  value={formValues.phone}
                  error={errors.phone}
                  icon={Phone}
                  onChange={(value) => updateField("phone", value)}
                />
              </div>
            </div>

            {message ? (
              <div
                className={`mt-5 rounded-2xl px-4 py-3 text-sm font-bold ${
                  status === "success" ? "bg-aqua/10 text-aqua" : "bg-coral/10 text-coral"
                }`}
                role="status"
              >
                {message}
              </div>
            ) : null}

            {hasErrors ? (
              <p className="mt-4 text-sm font-semibold text-coral">Please fix the highlighted fields.</p>
            ) : null}

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-coral px-7 py-4 text-base font-extrabold text-white shadow-xl shadow-coral/20 transition hover:-translate-y-0.5 hover:bg-[#fb5252] focus:outline-none focus:ring-4 focus:ring-coral/30 disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
            >
              {status === "loading" ? <Loader2 className="animate-spin" size={20} aria-hidden="true" /> : null}
              {status === "loading" ? "Submitting..." : "Submit Enquiry"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

type FieldProps = {
  id: keyof FormValues;
  label: string;
  value: string;
  error?: string;
  type?: string;
  icon: typeof User;
  onChange: (value: string) => void;
};

function Field({ id, label, value, error, type = "text", icon: Icon, onChange }: FieldProps) {
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-2 block text-sm font-black text-ink">{label}</span>
      <span className="relative block">
        <Icon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} aria-hidden="true" />
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`w-full rounded-2xl border bg-cloud py-4 pl-12 pr-4 font-semibold text-ink outline-none transition placeholder:text-slate-400 focus:ring-4 ${
            error ? "border-coral focus:ring-coral/20" : "border-slate-200 focus:border-aqua focus:ring-aqua/20"
          }`}
          placeholder={label}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      </span>
      {error ? (
        <span id={`${id}-error`} className="mt-2 block text-sm font-semibold text-coral">
          {error}
        </span>
      ) : null}
    </label>
  );
}
