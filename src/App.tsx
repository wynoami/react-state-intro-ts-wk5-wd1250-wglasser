import Header from "./Header";
import ToyCatalog from "./ToyCatalog";
import SleighManifest from "./SleighManifest";
import SleighProvider from "./SleighProvider";
import HolidayEffects from "./HolidayEffects";


export default function App() {
  return (
    <div>
    <SleighProvider>
      <HolidayEffects />
      <Header />
      <ToyCatalog />
      <SleighManifest />
    </SleighProvider>
    </div>
  );
}
