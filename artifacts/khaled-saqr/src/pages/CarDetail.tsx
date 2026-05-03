import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { ArrowRight, Users, Fuel, Settings, Calendar, Star, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useGetCar, useCreateBooking, getGetCarQueryKey, getListCarsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

const CATEGORIES: Record<string, string> = {
  sedan: "سيدان", suv: "SUV", luxury: "فاخرة", economy: "اقتصادية", pickup: "بيك آب",
};

export default function CarDetail() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: car, isLoading } = useGetCar(Number(id), {
    query: { queryKey: getGetCarQueryKey(Number(id)) },
  });

  const [form, setForm] = useState({
    customerName: "", customerPhone: "", customerEmail: "",
    startDate: "", endDate: "", notes: "",
  });

  const createBooking = useCreateBooking({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListCarsQueryKey() });
        toast({ title: "تم الحجز بنجاح", description: "سنتواصل معك قريباً لتأكيد الحجز" });
        navigate("/");
      },
      onError: () => {
        toast({ title: "خطأ", description: "فشل الحجز، يرجى المحاولة مرة أخرى", variant: "destructive" });
      },
    },
  });

  const totalDays = form.startDate && form.endDate
    ? Math.max(1, Math.ceil((new Date(form.endDate).getTime() - new Date(form.startDate).getTime()) / 86400000))
    : 0;

  const totalPrice = totalDays && car ? totalDays * Number(car.dailyRate) : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!car) return;
    createBooking.mutate({
      data: { ...form, carId: car.id },
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen" dir="rtl">
        <Navbar />
        <div className="pt-16 max-w-7xl mx-auto px-4 py-20">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4" />
            <div className="h-96 bg-gray-200 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!car) return null;

  const features: string[] = car.features ? JSON.parse(car.features) : [];

  return (
    <div className="min-h-screen bg-[hsl(36_25%_97%)]" dir="rtl">
      <Navbar />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <button onClick={() => navigate("/cars")} className="flex items-center gap-2 text-sm text-gray-500 hover:text-[hsl(222_47%_11%)] mb-6 transition-colors">
            <ArrowRight className="h-4 w-4" />
            العودة للسيارات
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Car Info */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="overflow-hidden border-0 shadow-lg">
                <img
                  src={car.imageUrl || "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800"}
                  alt={car.name}
                  className="w-full h-80 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-2xl font-black text-[hsl(222_47%_11%)]">{car.name}</h1>
                      <p className="text-gray-500">{car.brand} {car.model} • {car.year}</p>
                    </div>
                    <div className="text-left">
                      <div className="text-3xl font-black text-[hsl(222_47%_11%)]">{car.dailyRate}</div>
                      <div className="text-sm text-gray-400">ريال / يوم</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge className="bg-[hsl(43_75%_50%)] text-[hsl(222_47%_11%)] font-bold">
                      {CATEGORIES[car.category] || car.category}
                    </Badge>
                    {car.fuelType && (
                      <Badge variant="outline">{car.fuelType}</Badge>
                    )}
                    <Badge className={car.available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}>
                      {car.available ? "متاح للحجز" : "محجوز"}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-100 mb-4">
                    {car.seats && (
                      <div className="text-center">
                        <Users className="h-5 w-5 mx-auto text-[hsl(43_75%_50%)] mb-1" />
                        <div className="text-sm font-medium">{car.seats} مقاعد</div>
                      </div>
                    )}
                    {car.transmission && (
                      <div className="text-center">
                        <Settings className="h-5 w-5 mx-auto text-[hsl(43_75%_50%)] mb-1" />
                        <div className="text-sm font-medium">{car.transmission === "automatic" ? "أوتوماتيك" : "يدوي"}</div>
                      </div>
                    )}
                    {car.fuelType && (
                      <div className="text-center">
                        <Fuel className="h-5 w-5 mx-auto text-[hsl(43_75%_50%)] mb-1" />
                        <div className="text-sm font-medium">{car.fuelType}</div>
                      </div>
                    )}
                  </div>

                  {car.description && (
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{car.description}</p>
                  )}

                  {features.length > 0 && (
                    <div>
                      <h3 className="font-bold text-[hsl(222_47%_11%)] mb-3">المميزات</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {features.map((f, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                            {f}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            {/* Right: Booking Form */}
            <div>
              <Card className="p-6 border-0 shadow-lg sticky top-24">
                <h2 className="text-xl font-black text-[hsl(222_47%_11%)] mb-6">احجز هذه السيارة</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium mb-1.5 block">الاسم الكامل *</Label>
                    <Input
                      required
                      placeholder="محمد العتيبي"
                      value={form.customerName}
                      onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-1.5 block">رقم الجوال *</Label>
                    <Input
                      required
                      placeholder="+966 5X XXX XXXX"
                      value={form.customerPhone}
                      onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-1.5 block">البريد الإلكتروني</Label>
                    <Input
                      type="email"
                      placeholder="example@email.com"
                      value={form.customerEmail}
                      onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-sm font-medium mb-1.5 block">تاريخ البداية *</Label>
                      <Input
                        type="date"
                        required
                        value={form.startDate}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium mb-1.5 block">تاريخ النهاية *</Label>
                      <Input
                        type="date"
                        required
                        value={form.endDate}
                        min={form.startDate || new Date().toISOString().split("T")[0]}
                        onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-1.5 block">ملاحظات</Label>
                    <Textarea
                      placeholder="أي ملاحظات أو طلبات خاصة..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      rows={2}
                    />
                  </div>

                  {totalDays > 0 && (
                    <div className="bg-[hsl(222_47%_11%)/5] rounded-xl p-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">{car.dailyRate} ريال × {totalDays} يوم</span>
                        <span className="font-medium">{totalPrice} ريال</span>
                      </div>
                      <div className="flex justify-between font-bold text-[hsl(222_47%_11%)] text-base pt-2 border-t border-gray-200">
                        <span>الإجمالي</span>
                        <span>{totalPrice} ريال</span>
                      </div>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={!car.available || createBooking.isPending}
                    className="w-full bg-[hsl(43_75%_50%)] hover:bg-[hsl(43_75%_42%)] text-[hsl(222_47%_11%)] font-bold text-base py-5"
                  >
                    {createBooking.isPending ? "جاري الحجز..." : "تأكيد الحجز"}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
