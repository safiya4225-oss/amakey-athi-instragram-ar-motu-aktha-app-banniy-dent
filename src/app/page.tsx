import Sidebar from "@/components/layout/Sidebar";
import HomeFeed from "@/components/ui/HomeFeed";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Sidebar />
      <main className="md:ml-64">
        <div className="max-w-[470px] mx-auto pt-4 pb-20 md:pb-4 px-4 md:px-0">
          <HomeFeed />
        </div>
      </main>
    </div>
  );
}
