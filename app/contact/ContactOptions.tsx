import { siteConfig } from "@/config/site";

const linkClass =
  "flex w-full flex-col items-center rounded-2xl border-2 px-4 py-4 text-center transition-opacity hover:opacity-90 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gray-900";

export default function ContactOptions() {
  const { phone, email, colors } = siteConfig;

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
      <h2 className="text-xl font-bold text-gray-900">Call or Email Us</h2>
      <p className="mt-2 text-sm text-gray-600">
        Let us know which service you need, where the property is, and when you&apos;re available.
      </p>

      <div className="mt-6 space-y-4">
        <a
          href={`tel:${phone.replace(/\D/g, "")}`}
          className={`${linkClass} text-white`}
          style={{ backgroundColor: colors.primary, borderColor: colors.primary }}
        >
          <span className="text-sm font-medium">Call</span>
          <span className="text-lg font-bold">{phone}</span>
        </a>
        <a
          href={`mailto:${email}?subject=${encodeURIComponent("Quote request")}`}
          className={`${linkClass} bg-white`}
          style={{ color: colors.primary, borderColor: colors.primary }}
        >
          <span className="text-sm font-medium">Email</span>
          <span className="max-w-full break-words text-base font-bold sm:text-lg">{email}</span>
        </a>
      </div>
    </div>
  );
}
