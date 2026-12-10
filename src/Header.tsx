import logo from "./assets/sleigh-logo.svg";
import { useSleigh } from "./SleighContext";

export default function Header() {
  const { loadedToys } = useSleigh();

  // Bonus: add up the build hours of everything on the sleigh.
  const totalHours = loadedToys.reduce(
    (sum, toy) => sum + Number(toy.buildHours),
    0,
  );

  return (
    <div className="header">
      <img src={logo} alt="Santa's Workshop sleigh logo" className="logo" />
      <p className="tagline">Santa's Workshop · Toy Builder</p>
      <div className="enrollment">
        <div>Toys on the Sleigh: {loadedToys.length}</div>
        <div className="hours">Build Hours: {totalHours}</div>
      </div>
    </div>
  );
}
