// The shape of one toy coming back from /api/toys/json.
// Every value is a string in the JSON, just like the original courses.json.
export type Toy = {
    week: string;
    toyCode: string;
    toyName: string;
    buildHours: string;
    needsFirst: string;
};

// The column keys we can sort by.
export type SortKey = keyof Toy;
export type SortDirection = "asc" | "desc";