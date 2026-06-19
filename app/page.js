import { items } from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";

export default function Home() {
  return (
    <main>
      <h1>📚 My Library</h1>
      <p>Books I could read over and over again</p>

      <div className="grid">
        {
         
        }
      </div>
      <CardGrid items={items} />
    </main>
  );
}