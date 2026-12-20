import { usePortfolio } from "../context/PortfolioContext";
import { ContactSection } from "../components/ContactSection";

export function Contact() {
  const { data } = usePortfolio();
  return <ContactSection profile={data.profile} />;
}
