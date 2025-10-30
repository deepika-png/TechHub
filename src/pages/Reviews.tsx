import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star as StarIcon } from "lucide-react";
import { productImages, getProductImageByName } from "@/pages/Products"; // added import

type Review = {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  productName: string; // NEW: which product this review is for
};

const sampleReviews: Review[] = [
  { id: "1", author: "Alex", rating: 5, title: "Fantastic!", body: "Great device, exceeded expectations.", date: "2025-09-01", productName: "iPhone 15 Pro" },
  { id: "2", author: "Jamie", rating: 4, title: "Very good", body: "Solid performance and battery life.", date: "2025-08-12", productName: "Samsung Galaxy S24" },
  { id: "3", author: "Sam", rating: 3, title: "Okay", body: "Average, some quirks but acceptable for price.", date: "2025-07-21", productName: "MacBook Pro M3" },
  // ...add more sample reviews as needed, set productName to one of productImages[].name...
];

const Reviews: React.FC = () => {
  const [minRating, setMinRating] = useState<number>(0);
  const [sortNewest, setSortNewest] = useState<boolean>(true);

  // NEW: product selection state (default "All")
  const [selectedProduct, setSelectedProduct] = useState<string>("All");

  const filtered = useMemo(() => {
    const out = sampleReviews
      .filter(r => r.rating >= minRating)
      .filter(r => selectedProduct === "All" ? true : r.productName === selectedProduct);

    out.sort((a, b) => {
      if (sortNewest) {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });
    return out;
  }, [minRating, sortNewest, selectedProduct]);

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold">Ratings & Reviews</h1>

            {/* NEW: Product selector */}
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="rounded-md border px-2 py-1 bg-input ml-4"
            >
              <option value="All">All Products</option>
              {productImages.map((p) => (
                <option key={p.name} value={p.name}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Min rating</span>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="rounded-md border px-2 py-1 bg-input"
              >
                <option value={0}>All</option>
                <option value={1}>1+</option>
                <option value={2}>2+</option>
                <option value={3}>3+</option>
                <option value={4}>4+</option>
                <option value={5}>5</option>
              </select>
            </label>

            <Button variant="outline" onClick={() => setSortNewest(s => !s)}>
              {sortNewest ? "Newest" : "Oldest"}
            </Button>
          </div>
        </div>

        {/* NEW: show selected product name + image */}
        {selectedProduct !== "All" && (
          <div className="mb-6 flex items-center gap-4">
            <img
              src={getProductImageByName(selectedProduct)}
              alt={selectedProduct}
              className="w-28 h-28 object-cover rounded-md shadow-sm"
            />
            <div>
              <h2 className="text-xl font-semibold">{selectedProduct}</h2>
            </div>
          </div>
        )}

        <div className="grid gap-4">
          {filtered.length === 0 && (
            <div className="text-center text-muted-foreground">No reviews match the filter.</div>
          )}

          {filtered.map((r) => (
            <Card key={r.id} className="shadow-sm">
              <CardHeader className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-lg font-semibold">{r.title}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{r.author}</span>
                    <span>•</span>
                    <span>{new Date(r.date).toLocaleDateString()}</span>
                    <span>•</span>
                    <span className="italic text-xs">{r.productName}</span> {/* show product name on each review */}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className="flex items-center gap-1 text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`w-4 h-4 ${i < r.rating ? "opacity-100" : "opacity-30"}`}
                      />
                    ))}
                  </span>
                  <span className="text-sm text-muted-foreground">{r.rating.toFixed(1)}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{r.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Reviews;
