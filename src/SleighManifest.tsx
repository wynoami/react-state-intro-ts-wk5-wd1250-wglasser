import { useSleigh } from "./SleighContext";

export default function SleighManifest() {
    const { loadedToys, unloadToy } = useSleigh();

    return (
        <div className="class-schedule">
            <h1>Sleigh Manifest</h1>
            <table>
                <thead>
                    <tr>
                        <th>Toy Code</th>
                        <th>Toy Name</th>
                        <th>Unload</th>
                    </tr>
                </thead>
                <tbody>
                    {loadedToys.map((toy) => (
                        <tr key={toy.toyCode}>
                            <td>{toy.toyCode}</td>
                            <td>{toy.toyName}</td>
                            <td>
                                <button onClick={() => unloadToy(toy.toyCode)}>Unload</button>
                            </td>
                        </tr>
                    ))}
                    {loadedToys.length === 0 && (
                        <tr>
                            <td colSpan={3}>The sleighis empty. Load some toys!</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}