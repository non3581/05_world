import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { type Country } from "../types/country"; // ใช้ type import ตามที่คุณแก้ไข
import { countryService } from "../services/api";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const DetailPage = () => {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [wikiSummary, setWikiSummary] = useState("");

  useEffect(() => {
    const fetchDetail = async () => {
      if (!code) return;
      try {
        const data = await countryService.getCountryByCode(code);
        setCountry(data);
      } catch (error) {
        console.error("Failed to fetch country detail", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [code]);

  useEffect(() => {
    if (country) {
      countryService.getWikiSummary(country.name.common).then(setWikiSummary);
    }
  }, [country]);

  if (loading)
    return <div className="p-10 text-center">Loading Country Details...</div>;
  if (!country)
    return <div className="p-10 text-center">Country not found!</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 px-6 py-2 bg-button-bg text-button-text shadow-md rounded-md flex items-center gap-2 hover:bg-button-hover-bg hover:text-button-hover-text"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div>
          <img
            src={country.flags.svg}
            alt={country.flags.alt || `Flag of ${country.name.common}`}
            className="w-full h-auto rounded-lg shadow-md"
          />
          <div className="mt-8 p-6 bg-app-bg rounded-xl border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-3">About the Country</h3>
            <p className="leading-relaxed opacity-80">
              {wikiSummary || "Loading history..."}
            </p>
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-6">{country.name.common}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 mb-8">
            <p>
              <strong>Native Name:</strong>{" "}
              {Object.values(country.name.nativeName || {})[0]?.common || "N/A"}
            </p>
            <p>
              <strong>Population:</strong> {country.population.toLocaleString()}
            </p>
            <p>
              <strong>Region:</strong> {country.region}
            </p>
            <p>
              <strong>Sub Region:</strong> {country.subregion}
            </p>
            <p>
              <strong>Capital:</strong> {country.capital?.join(", ")}
            </p>
            <p>
              <strong>Currencies:</strong>{" "}
              {Object.values(country.currencies || {})
                .map((c) => c.name)
                .join(", ")}
            </p>
            <p>
              <strong>Languages:</strong>{" "}
              {Object.values(country.languages || {}).join(", ")}
            </p>
          </div>

          <div className="mb-8">
            <h3 className="font-semibold mb-3">Border Countries:</h3>
            <div className="flex flex-wrap gap-2">
              {country.borders?.length
                ? country.borders.map((border) => (
                    <Link
                      key={border}
                      to={`/country/${border}`}
                      className="px-4 py-1 bg-button-bg text-button-text shadow-sm border border-gray-100 rounded text-sm hover:bg-button-hover-bg hover:text-button-hover-text"
                    >
                      {border}
                    </Link>
                  ))
                : "None"}
            </div>
          </div>

          <div className="h-64 w-full rounded-lg overflow-hidden shadow-inner border border-gray-200">
            <MapContainer
              center={country.latlng}
              zoom={5}
              scrollWheelZoom={false}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={country.latlng}>
                <Popup>{country.name.common}</Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
