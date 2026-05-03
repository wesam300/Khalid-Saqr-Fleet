import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Car } from "lucide-react";
import {
  useListCars, useCreateCar, useUpdateCar, useDeleteCar,
  getListCarsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

type CarForm = {
  name: string; brand: string; model: string; year: string;
  category: string; dailyRate: string; imageUrl: string;
  description: string; features: string; available: boolean;
  seats: string; transmission: string; fuelType: string;
};

const EMPTY: CarForm = {
  name: "", brand: "", model: "", year: "", category: "sedan",
  dailyRate: "", imageUrl: "", description: "", features: "",
  available: true, seats: "", transmission: "automatic", fuelType: "بنزين",
};

const CATEGORIES: Record<string, string> = {
  sedan: "سيدان", suv: "SUV", luxury: "فاخرة", economy: "اقتصادية", pickup: "بيك آب",
};

export default function DashboardCars() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<CarForm>(EMPTY);

  const { data: cars = [], isLoading } = useListCars(undefined, { query: { queryKey: getListCarsQueryKey() } });
  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListCarsQueryKey() });

  const createCar = useCreateCar({ mutation: { onSuccess: () => { invalidate(); setOpen(false); toast({ title: "تمت إضافة السيارة" }); } } });
  const updateCar = useUpdateCar({ mutation: { onSuccess: () => { invalidate(); setOpen(false); toast({ title: "تم تحديث السيارة" }); } } });
  const deleteCar = useDeleteCar({ mutation: { onSuccess: () => { invalidate(); toast({ title: "تم حذف السيارة" }); } } });

  const openAdd = () => { setForm(EMPTY); setEditId(null); setOpen(true); };
  const openEdit = (car: (typeof cars)[0]) => {
    setForm({
      name: car.name, brand: car.brand, model: car.model, year: String(car.year),
      category: car.category, dailyRate: String(car.dailyRate), imageUrl: car.imageUrl || "",
      description: car.description || "", features: car.features || "",
      available: car.available, seats: car.seats ? String(car.seats) : "",
      transmission: car.transmission || "automatic", fuelType: car.fuelType || "بنزين",
    });
    setEditId(car.id);
    setOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...form, year: Number(form.year), dailyRate: Number(form.dailyRate),
      seats: form.seats ? Number(form.seats) : undefined,
    };
    if (editId) updateCar.mutate({ id: editId, data });
    else createCar.mutate({ data });
  };

  const f = (field: keyof CarForm, val: string | boolean) => setForm((p) => ({ ...p, [field]: val }));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-[hsl(222_47%_11%)]">إدارة السيارات</h1>
            <p className="text-gray-500 text-sm mt-1">{cars.length} سيارة في الأسطول</p>
          </div>
          <Button onClick={openAdd} className="bg-[hsl(43_75%_50%)] hover:bg-[hsl(43_75%_42%)] text-[hsl(222_47%_11%)] font-bold gap-2">
            <Plus className="h-4 w-4" />
            إضافة سيارة
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-48 bg-gray-200 rounded-xl animate-pulse" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cars.map((car) => (
              <Card key={car.id} className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={car.imageUrl || "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400"}
                    alt={car.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className={car.available ? "bg-green-500 text-white" : "bg-red-500 text-white"}>
                      {car.available ? "متاح" : "محجوز"}
                    </Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-[hsl(222_47%_11%)] mb-1">{car.name}</h3>
                  <p className="text-xs text-gray-500 mb-2">{car.brand} • {CATEGORIES[car.category] || car.category} • {car.year}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[hsl(222_47%_11%)]">{car.dailyRate} ريال/يوم</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => openEdit(car)} className="h-8 w-8 p-0">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => { if (confirm("هل أنت متأكد من الحذف؟")) deleteCar.mutate({ id: car.id }); }}
                        className="h-8 w-8 p-0 border-red-200 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle className="font-black text-[hsl(222_47%_11%)]">
              {editId ? "تعديل السيارة" : "إضافة سيارة جديدة"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs font-medium mb-1 block">اسم السيارة *</Label><Input required value={form.name} onChange={(e) => f("name", e.target.value)} placeholder="كامري 2024" /></div>
              <div><Label className="text-xs font-medium mb-1 block">الماركة *</Label><Input required value={form.brand} onChange={(e) => f("brand", e.target.value)} placeholder="تويوتا" /></div>
              <div><Label className="text-xs font-medium mb-1 block">الموديل *</Label><Input required value={form.model} onChange={(e) => f("model", e.target.value)} placeholder="Camry" /></div>
              <div><Label className="text-xs font-medium mb-1 block">السنة *</Label><Input required type="number" value={form.year} onChange={(e) => f("year", e.target.value)} placeholder="2024" /></div>
              <div>
                <Label className="text-xs font-medium mb-1 block">الفئة</Label>
                <select value={form.category} onChange={(e) => f("category", e.target.value)} className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background">
                  {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div><Label className="text-xs font-medium mb-1 block">السعر اليومي (ريال) *</Label><Input required type="number" value={form.dailyRate} onChange={(e) => f("dailyRate", e.target.value)} placeholder="250" /></div>
              <div><Label className="text-xs font-medium mb-1 block">عدد المقاعد</Label><Input type="number" value={form.seats} onChange={(e) => f("seats", e.target.value)} placeholder="5" /></div>
              <div>
                <Label className="text-xs font-medium mb-1 block">ناقل الحركة</Label>
                <select value={form.transmission} onChange={(e) => f("transmission", e.target.value)} className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background">
                  <option value="automatic">أوتوماتيك</option>
                  <option value="manual">يدوي</option>
                </select>
              </div>
              <div><Label className="text-xs font-medium mb-1 block">نوع الوقود</Label><Input value={form.fuelType} onChange={(e) => f("fuelType", e.target.value)} placeholder="بنزين / كهربائي / هجين" /></div>
              <div className="flex items-center gap-2 pt-4">
                <input type="checkbox" id="avail" checked={form.available} onChange={(e) => f("available", e.target.checked)} className="h-4 w-4" />
                <label htmlFor="avail" className="text-sm font-medium">متاح للحجز</label>
              </div>
            </div>
            <div><Label className="text-xs font-medium mb-1 block">رابط الصورة</Label><Input value={form.imageUrl} onChange={(e) => f("imageUrl", e.target.value)} placeholder="https://..." /></div>
            <div><Label className="text-xs font-medium mb-1 block">الوصف</Label><Textarea value={form.description} onChange={(e) => f("description", e.target.value)} rows={2} placeholder="وصف السيارة..." /></div>
            <div><Label className="text-xs font-medium mb-1 block">المميزات (مصفوفة JSON)</Label><Textarea value={form.features} onChange={(e) => f("features", e.target.value)} rows={2} placeholder='["مكيف هواء", "نظام ملاحة"]' /></div>
            <div className="flex gap-3 pt-2">
              <Button type="submit" disabled={createCar.isPending || updateCar.isPending} className="flex-1 bg-[hsl(43_75%_50%)] hover:bg-[hsl(43_75%_42%)] text-[hsl(222_47%_11%)] font-bold">
                {editId ? "حفظ التعديلات" : "إضافة السيارة"}
              </Button>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
