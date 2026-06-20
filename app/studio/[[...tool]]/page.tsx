export { metadata, viewport } from "next-sanity/studio";
import { StudioClient } from "@/components/studio-client";
import { isSanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="min-h-screen bg-white px-6 py-16 text-gray-900">
        <div className="mx-auto max-w-3xl border border-gray-200 p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Sanity Setup Required</p>
          <h1 className="mt-4 text-3xl font-bold">Isi environment Sanity dulu supaya CMS bisa dipakai.</h1>
          <p className="mt-4 text-base leading-7 text-gray-600">
            Salin <code>.env.example</code> menjadi <code>.env.local</code>, lalu isi <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code>,
            <code> NEXT_PUBLIC_SANITY_DATASET</code>, dan <code>NEXT_PUBLIC_SANITY_API_VERSION</code>.
          </p>
        </div>
      </main>
    );
  }

  return <StudioClient />;
}
