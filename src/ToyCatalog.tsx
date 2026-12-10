import { useEffect, useState } from "react";
import { useSleigh } from "./SleighContext";
import type { SortDirection, SortKey, Toy } from "./types";

const PAGE_SIZE = 5;

// Column headings, in order. `key` is the property on a Toy object.
const COLUMNS: { key: SortKey; label: string }[] = [
    { key: "week", label: "Workshop Week" },
    { key: "toyCode", label: "Toy Code" },
    { key: "toyName", label: "Toy Name" },
    { key: "buildHours", label: "Build Hours" },
    { key: "needsFirst", label: "Needs Built First" },
];

// These two columns hold numbers (stored as strings), so sort them as numbers.
const NUMERIC_COLUMNS: SortKey[] = ["week", "buildHours"]

export default function ToyCatalog() {
    const [toys, setToys] = useState<Toy[]>([]);
    const [search, setSearch] = useState("");
    const [sortKey, setSortKey] = useState<SortKey | null> (null);
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
    const [page, setPage] = useState(0);

    const { loadedToys, loadToy } = useSleigh();

    // Fetch the toys once, when the component first renders.
    useEffect(() => {
        fetch("./api/toys.json")
            .then((response) => response.json())
            .then((data: Toy[]) => setToys(data))
            .catch((error) => console.error("Could not load toys:", error))
    }, []);

    // Filter by Toy Code or Toy Name, ignoring upper/lower case.
    const searchText = search.toLowerCase();
    const filteredToys = toys.filter(
        (toy) =>
            toy.toyCode.toLowerCase().includes(searchText) ||
            toy.toyName.toLowerCase().includes(searchText),
    );

    // Sort a copy (never sort state directly: .sort() changes the array in place).
    const sortedToys = [...filteredToys];
    if (sortKey) {
        sortedToys.sort((a,b) => {
            let result: number;
            if (NUMERIC_COLUMNS.includes(sortKey)) {
                result = Number(a[sortKey]) - Number(b[sortKey]);
            } else {
                result = a[sortKey].localeCompare(b[sortKey]);
            }
            return sortDirection === "asc" ? result : -result;
        });
    }

    // Only show 5 rows of the current page.
    const totalPages = Math.ceil(sortedToys.length / PAGE_SIZE);
    const pageToys = sortedToys.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
    const isFirstPage = page === 0;
    const isLastPage = page >= totalPages - 1;

    function handleSearch(value: string) {
        setSearch(value);
        setPage(0); // new search results start on page 1
    }

    function handleSort(key: SortKey) {
        if (key === sortKey) {
            // Same column clicked again: flip the direction.
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            // New column: start ascending.
            setSortKey(key);
            setSortDirection("asc");
        }
        setPage(0);
    }

    return (
        <div className="school-catalog">
            <h1>Toy Catalog</h1>
            <input
                type="text"
                placeholder="Search toys by code or name"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
            />
            <table>
                <thead>
                    <tr>
                        {COLUMNS.map((column) => (
                            <th
                                key={column.key}
                                className={sortKey === column.key ? "selected" : ""}
                                onClick={() => handleSort(column.key)}
                            >
                                {column.label}
                                {sortKey === column.key && (sortDirection === "asc" ? " ▲" : " ▼")}
                            </th>
                        ))}
                        <th>Load</th>
                    </tr>
                </thead>
                <tbody>
                    {pageToys.map((toy) => {
                        const isLoaded = loadedToys.some((t) => t.toyCode === toy.toyCode);
                        return (
                        <tr key={toy.toyCode}>
                            <td>{toy.week}</td>
                            <td>{toy.toyCode}</td>
                            <td>{toy.toyName}</td>
                            <td>{toy.buildHours}</td>
                            <td>{toy.needsFirst}</td>
                            <td>
                                <button disabled={isLoaded} onClick={() => loadToy(toy)}>
                                    {isLoaded ? "Loaded" : "Load"}
                                </button>
                            </td>
                        </tr>
                        );
                    })}
                    {pageToys.length === 0 && (
                        <tr>
                            <td colSpan={6}>No toys match "{search}"</td>
                        </tr>
                    )}
                </tbody>
            </table>
            <div className="pagination">
                <button disabled={isFirstPage} onClick={() => setPage(page - 1)}>Previous</button>
                <button disabled={isLastPage} onClick={() => setPage(page + 1)}>Next</button>
            </div>
        </div>
    );
}