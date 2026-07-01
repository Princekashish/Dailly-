import Sidebar from "@/components/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex ">
      <Sidebar />
      <main className="p-4 flex-1  relative bg-[#FAFAFA]">
        {children}
      </main>
    </div>
  );
}