import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <section className="grow">{children}</section>
      <Footer />
    </div>
      
  );
}