import { useState } from "react";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import LoadingAudit from "./pages/LoadingAudit";
import AuditResults from "./pages/AuditResults";
import ContentCalendar from "./pages/ContentCalendar";
import Pricing from "./pages/Pricing";
import type { AppPage, AuditData, BusinessForm, InstagramPost } from "./types";

export default function App() {
  const [page, setPage] = useState<AppPage>("landing");
  const [business, setBusiness] = useState<BusinessForm>({
    businessName: "",
    businessType: "",
    address: "",
  });
  const [auditData, setAuditData] = useState<AuditData | null>(null);
  const [posts, setPosts] = useState<InstagramPost[]>([]);

  const navigate = (p: AppPage) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setPage(p);
  };

  return (
    <div className="min-h-screen">
      <Navbar page={page} navigate={navigate} />
      {page === "landing" && (
        <Landing
          business={business}
          setBusiness={setBusiness}
          navigate={navigate}
        />
      )}
      {page === "loading" && (
        <LoadingAudit
          business={business}
          setAuditData={setAuditData}
          setPosts={setPosts}
          navigate={navigate}
        />
      )}
      {page === "audit" && auditData && (
        <AuditResults
          business={business}
          auditData={auditData}
          navigate={navigate}
        />
      )}
      {page === "content" && (
        <ContentCalendar
          business={business}
          posts={posts}
          navigate={navigate}
        />
      )}
      {page === "pricing" && <Pricing navigate={navigate} />}
    </div>
  );
}
