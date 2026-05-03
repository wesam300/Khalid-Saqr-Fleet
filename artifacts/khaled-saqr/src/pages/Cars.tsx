import { useState } from "react";
import { Link } from "wouter";
import { Search, Filter, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useListCars, getListCarsQueryKey } from "@workspace/api-client-react";

const CATEGORIES: Record<string, string> = {
  all: "الكل",
  sedan: "سيدان",
  suv: "SUV",
  luxury: "فاخرة",
  economy: "اقتصادية",
  pickup: "بيك آب",
};

export default function Cars() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const { data: cars = [], isLoading } = useListCars(undefined, {
    query: { queryKey: getListCarsQueryKey() },
  });

  const filtered = cars.filter((car) => {
    const matchCat = category === "all" || car.category === category;
    const matchSearch =
      !search ||
      car.name.includes(search) ||
      car.brand.includes(search) ||
      car.model.includes(search);
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen" dir="rtl">
      <Navbar />
      <div className="pt-16">
        {/* Header */}
        <div className="bg-[hsl(222_47%_11%)] text-white py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="text-sm font-bold text-[hsl(43_75%_50%)] mb-2 uppercase tracking-wider">أسطولنا</div>
            <h1 className="text-4xl font-black mb-4">جميع السيارات المتاحة</h1>
            <p className="text-gray-400 max-w-xl mx-auto">
              اختر من بين أفضل السيارات بأسعار تنافسية وخدمة متميزة
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="sticky top-16 z-40 bg-white shadow-sm border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row gap-3 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="ابحث عن سيارة..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pr-9"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {Object.entries(CATEGORIES).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setCategory(key)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    category === key
                      ? "bg-[hsl(222_47%_11%)] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cars Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-72 bg-gray-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24 text-gray-400">
              <Filter className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p>لا توجد سيارات تطابق البحث</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((car) => (
                <Link key={car.id} href={`/cars/${car.id}`}>
                  <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-md h-full">
                    <div className="relative overflow-hidden h-48">
                      <img
                        src={car.imageUrl || "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400"}
                        alt={car.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 flex gap-1">
                        <Badge className="bg-[hsl(43_75%_50%)] text-[hsl(222_47%_11%)] font-bold text-xs">
                          {CATEGORIES[car.category] || car.category}
                        </Badge>
                        {car.fuelType === "كهربائي" && (
                          <Badge className="bg-green-500 text-white text-xs">كهربائي</Badge>
                        )}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-[hsl(222_47%_11%)] mb-1">{car.name}</h3>
                      <p className="text-xs text-gray-500 mb-2">{car.brand} {car.model} • {car.year}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                        {car.seats && <span>{car.seats} مقاعد</span>}
                        {car.transmission && <span>{car.transmission === "automatic" ? "أوتوماتيك" : "يدوي"}</span>}
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xl font-black text-[hsl(222_47%_11%)]">{car.dailyRate}</span>
                          <span className="text-xs text-gray-400 mr-1">ريال/يوم</span>
                        </div>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${car.available ? "text-green-600 bg-green-50" : "text-red-500 bg-red-50"}`}>
                          {car.available ? "متاح" : "محجوز"}
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
