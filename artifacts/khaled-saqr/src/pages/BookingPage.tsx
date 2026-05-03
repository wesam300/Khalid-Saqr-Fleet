import { useState } from "react";
import { useLocation } from "wouter";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useListCars, useCreateBooking, getListCarsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function BookingPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [done, setDone] = useState(false);

  const { data: cars = [] } = useListCars({ available: true }, {
    query: { queryKey: getListCarsQueryKey({ available: true }) },
  });

  const [form, setForm] = useState({
    customerName: "", customerPhone: "", customerEmail: "",
    carId: "" as string | number, startDate: "", endDate: "", notes: "",
  });

  const selectedCar = cars.find((c) => c.id === Number(form.carId));
  const totalDays = form.startDate && form.endDate
    ? Math.max(1, Math.ceil((new Date(form.endDate).getTime() - new Date(form.startDate).getTime()) / 86400000))
    : 0;
  const totalPrice = totalDays && selectedCar ? totalDays * Number(selectedCar.dailyRate) : 0;

  const createBooking = useCreateBooking({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListCarsQueryKey() });
        setDone(true);
      },
      onError: () => {
        toast({ title: "خطأ", description: "فشل الحجز، يرجى المحاولة مرة أخرى", variant: "destructive" });
      },
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking.mutate({
      data: { ...form, carId: Number(form.carId) },
    });
  };

  if (done) {
    return (
      <div className="min-h-screen" dir="rtl">
        <Navbar />
        <div className="pt-16 flex items-center justify-center min-h-screen px-4">
          <div className="text-center max-w-md">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-green-100 rounded-full">
                <CheckCircle2 className="h-16 w-16 text-green-600" />
              </div>
            </div>
            <h1 className="text-3xl font-black text-[hsl(222_47%_11%)] mb-3">تم الحجز بنجاح!</h1>
            <p className="text-gray-500 mb-8">سنتواصل معك قريباً لتأكيد حجزك. شكراً لاختيارك شركة خالد صقر.</p>
            <div className="flex gap-3 justify-center">
              <Button
                onClick={() => navigate("/")}
                className="bg-[hsl(222_47%_11%)] hover:bg-[hsl(222_47%_18%)] text-white font-bold"
              >
                العودة للرئيسية
              </Button>
              <Button
                variant="outline"
                onClick={() => { setDone(false); setForm({ customerName: "", customerPhone: "", customerEmail: "", carId: "", startDate: "", endDate: "", notes: "" }); }}
              >
                حجز آخر
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[hsl(36_25%_97%)]" dir="rtl">
      <Navbar />
      <div className="pt-16">
        <div className="bg-[hsl(222_47%_11%)] text-white py-16 px-4 text-center">
          <div className="text-sm font-bold text-[hsl(43_75%_50%)] mb-2 uppercase tracking-wider">الحجز</div>
          <h1 className="text-4xl font-black mb-3">احجز سيارتك الآن</h1>
          <p className="text-gray-400">أكمل النموذج وسنتواصل معك لتأكيد الحجز</p>
        </div>
        <div className="max-w-2xl mx-auto px-4 py-12">
          <Card className="p-8 border-0 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">الاسم الكامل *</Label>
                  <Input required placeholder="محمد العتيبي" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">رقم الجوال *</Label>
                  <Input required placeholder="+966 5X XXX XXXX" value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} />
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium mb-1.5 block">البريد الإلكتروني</Label>
                <Input type="email" placeholder="example@email.com" value={form.customerEmail} onChange={(e) => setForm({ ...form, customerEmail: e.target.value })} />
              </div>
              <div>
                <Label className="text-sm font-medium mb-1.5 block">اختر السيارة *</Label>
                <select
                  required
                  value={form.carId}
                  onChange={(e) => setForm({ ...form, carId: e.target.value })}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">-- اختر سيارة --</option>
                  {cars.map((car) => (
                    <option key={car.id} value={car.id}>
                      {car.name} — {car.dailyRate} ريال/يوم
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">تاريخ البداية *</Label>
                  <Input type="date" required value={form.startDate} min={new Date().toISOString().split("T")[0]} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">تاريخ النهاية *</Label>
                  <Input type="date" required value={form.endDate} min={form.startDate || new Date().toISOString().split("T")[0]} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium mb-1.5 block">ملاحظات إضافية</Label>
                <Textarea placeholder="أي طلبات أو ملاحظات خاصة..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} />
              </div>
              {totalDays > 0 && selectedCar && (
                <div className="bg-[hsl(222_47%_11%)/5] rounded-xl p-4 space-y-2 text-sm border border-[hsl(222_47%_11%)/10]">
                  <div className="flex justify-between text-gray-600">
                    <span>{selectedCar.name}</span>
                    <span>{selectedCar.dailyRate} ريال/يوم × {totalDays} يوم</span>
                  </div>
                  <div className="flex justify-between font-black text-[hsl(222_47%_11%)] text-lg pt-2 border-t border-gray-200">
                    <span>الإجمالي المتوقع</span>
                    <span>{totalPrice} ريال</span>
                  </div>
                </div>
              )}
              <Button type="submit" disabled={createBooking.isPending} className="w-full bg-[hsl(43_75%_50%)] hover:bg-[hsl(43_75%_42%)] text-[hsl(222_47%_11%)] font-black text-base py-6">
                {createBooking.isPending ? "جاري إرسال الطلب..." : "تأكيد طلب الحجز"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
