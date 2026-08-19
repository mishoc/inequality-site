import SearchClient from "@/components/SearchClient";

export const metadata = { title: "Search — Inequality Explained" };

export default function SearchPage() {
  return (
    <div className="mx-auto w-full max-w-[760px] px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Search</h1>
      <div className="mt-4">
        <SearchClient />
      </div>
    </div>
  );
}
