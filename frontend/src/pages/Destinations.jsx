import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { useReveal } from "../hooks/useReveal";
import { usePageMeta } from "../hooks/usePageMeta";
import { useWishlist } from "../hooks/useWishlist";
import { useToast } from "../context/ToastContext";

const destinations = [
  { name: "Everest Region", province: "Solukhumbu", photo: "/images/packages/everest-base-camp-trek.jpg", packageId: "everest-base-camp-trek" },
  { name: "Annapurna Region", province: "Gandaki", photo: "/images/packages/annapurna-circuit.jpg", packageId: "annapurna-circuit" },
  { name: "Mustang", province: "Gandaki", photo: "/images/packages/muktinath-tour.jpg", packageId: "muktinath-tour" },
  { name: "Rara Lake", province: "Karnali", photo: "/images/packages/rara-lake-tour.jpg", packageId: "rara-lake-tour" },
  { name: "Dolpa", province: "Karnali", photo: "/images/packages/shey-phoksundo-trek.jpg", packageId: "shey-phoksundo-trek" },
  { name: "Pokhara", province: "Gandaki", photo: "/images/packages/pokhara-city-lakes.jpg", packageId: "pokhara-city-lakes" },
  { name: "Chitwan", province: "Bagmati", photo: "/images/packages/chitwan-jungle-safari.jpg", packageId: "chitwan-jungle-safari" },
  { name: "Kathmandu Valley", province: "Bagmati", photo: "/images/site/kathmandu-valley.jpg", packageId: null },
  { name: "Pashupatinath Temple", province: "Bagmati", photo: "/images/packages/pashupatinath-darshan.jpg", packageId: "pashupatinath-darshan" },
  { name: "Swayambhunath", province: "Bagmati", photo: "/images/packages/swayambhunath-stupa-tour.jpg", packageId: "swayambhunath-stupa-tour" },
  { name: "Boudhanath Stupa", province: "Bagmati", photo: "/images/packages/boudhanath-stupa-tour.jpg", packageId: "boudhanath-stupa-tour" },
  { name: "Bhaktapur Durbar Square", province: "Bagmati", photo: "/images/packages/bhaktapur-durbar-square-tour.jpg", packageId: "bhaktapur-durbar-square-tour" },
  { name: "Patan Durbar Square", province: "Bagmati", photo: "/images/packages/patan-durbar-square-tour.jpg", packageId: "patan-durbar-square-tour" },
  { name: "Nagarkot", province: "Bagmati", photo: "/images/packages/nagarkot-sunrise-tour.jpg", packageId: "nagarkot-sunrise-tour" },
  { name: "Chandragiri", province: "Bagmati", photo: "/images/packages/chandragiri-hills-tour.jpg", packageId: "chandragiri-hills-tour" },
  { name: "Lo Manthang", province: "Gandaki", photo: "/images/packages/lo-manthang-upper-mustang-trek.jpg", packageId: "lo-manthang-upper-mustang-trek" },
  { name: "Pachal Jharana", province: "Karnali", photo: "/images/packages/pachal-jharana-waterfall-tour.jpg", packageId: "pachal-jharana-waterfall-tour" },
  { name: "Bulbulule", province: "Karnali", photo: "/images/packages/bulbulule-tour.jpg", packageId: "bulbulule-tour" },
  { name: "Manang", province: "Gandaki", photo: "/images/packages/manang-valley-tour.jpg", packageId: "manang-valley-tour" },
  { name: "Machhapuchhre (Fishtail)", province: "Gandaki", photo: "/images/packages/machhapuchhre-viewpoint-tour.jpg", packageId: "machhapuchhre-viewpoint-tour" },
  { name: "Api Himal", province: "Sudurpashchim", photo: "/images/packages/api-himal-trek.jpg", packageId: "api-himal-trek" },
  { name: "8,000m+ Peaks Expedition", province: "Himalayan", photo: "/images/packages/nepal-8000m-peaks-expedition.jpg", packageId: "nepal-8000m-peaks-expedition" },
  { name: "Tripurasundari Temple", province: "Karnali", photo: "/images/packages/tripurasundari-temple-tour.jpg", packageId: "tripurasundari-temple-tour" },
  { name: "Chhayanath Temple", province: "Karnali", photo: "/images/packages/chhayanath-temple-tour.jpg", packageId: "chhayanath-temple-tour" },
  { name: "Kankrebihar", province: "Karnali", photo: "/images/packages/kankrebihar-tour.jpg", packageId: "kankrebihar-tour" },
  { name: "Deuti Bajyai Temple", province: "Karnali", photo: "/images/packages/deuti-bajyai-temple-tour.jpg", packageId: "deuti-bajyai-temple-tour" },
  { name: "Badimalika Temple", province: "Sudurpashchim", photo: "/images/packages/badimalika-temple-trek.jpg", packageId: "badimalika-temple-trek" },
  { name: "Bardiya National Park", province: "Lumbini", photo: "/images/packages/bardiya-national-park-safari.jpg", packageId: "bardiya-national-park-safari" },
  { name: "Banke National Park", province: "Lumbini", photo: "/images/packages/banke-national-park-safari.jpg", packageId: "banke-national-park-safari" },
  { name: "Jungle Safari (Terai)", province: "Terai", photo: "/images/packages/terai-jungle-safari.jpg", packageId: "terai-jungle-safari" },
  { name: "Lake Mansarovar (via Humla)", province: "Cross-Border", photo: "/images/packages/kailash-mansarovar-yatra.jpg", packageId: "kailash-mansarovar-yatra" },
];

export default function Destinations() {
  usePageMeta("Destinations", "Explore Nepal's top trekking and travel destinations — Everest, Annapurna, Mustang, Rara Lake, Dolpa, Pokhara, Chitwan and more.");
  useReveal();
  const { has, toggle } = useWishlist();
  const { showToast } = useToast();

  return (
    <>
      <PageHero eyebrow="Destinations" title="Where We Take Travelers" subtitle="From lakeside cities to high Himalayan passes." />
      <section className="content-page">
        <div className="wrap">
          <div className="pkg-grid">
            {destinations.map((d) => {
              const saved = d.packageId ? has(d.packageId) : false;
              return (
                <Link to={d.packageId ? `/packages/${d.packageId}` : "/packages"} className="pkg-card reveal" key={d.name} style={{ display: "block" }}>
                  <div className="pkg-media">
                    {d.packageId && (
                      <button
                        type="button"
                        className={`wishlist-btn${saved ? " active" : ""}`}
                        aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                        aria-pressed={saved}
                        onClick={(e) => {
                          e.preventDefault();
                          toggle(d.packageId);
                          showToast(saved ? `Removed "${d.name}" from wishlist` : `Saved "${d.name}" to wishlist`, "info", 2200);
                        }}
                      >
                        {saved ? "♥" : "♡"}
                      </button>
                    )}
                    <img src={d.photo} alt={d.name} loading="lazy" />
                  </div>
                  <div className="pkg-body">
                    <div className="loc">📍 {d.province} Province</div>
                    <h3>{d.name}</h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
