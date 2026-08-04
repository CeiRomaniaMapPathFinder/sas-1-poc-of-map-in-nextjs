import RomaniaMap from "../components/RomaniaMap";

export default function HomePage() {
  return (
    <main style={{width: "100%", maxWidth: "1250px", margin: "0 auto", padding: "24px",}}>
      <header style={{marginBottom: "12px",}}>
        <h1 style={{margin: "0 0 8px",fontSize: "32px",}}>
          Romania Map
        </h1>
      </header>
      <RomaniaMap />
    </main>
  );
}