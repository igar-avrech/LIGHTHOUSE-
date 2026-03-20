import MemberSidebar from "@/components/member/MemberSidebar";

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", direction: "rtl" }}>
      <MemberSidebar />
      <main style={{
        flex: 1,
        minWidth: 0,
        // On mobile, add bottom padding so content isn't hidden behind the fixed nav
      }}>
        {children}
      </main>
    </div>
  );
}
