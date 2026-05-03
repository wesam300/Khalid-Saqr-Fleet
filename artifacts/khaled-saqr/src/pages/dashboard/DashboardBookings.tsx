import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Eye, Calendar } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  useListBookings, useUpdateBooking, useDeleteBooking,
  getListBookingsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

const STATUS_LABELS: Record<string, { label: string; class: string }> = {
  pending: { label: "معلق", class: "bg-yellow-100 text-yellow-700" },
  confirmed: { label: "مؤكد", class: "bg-green-100 text-green-700" },
  cancelled: { label: "ملغي", class: "bg-red-100 text-red-600" },
  completed: { label: "مكتمل", class: "bg-blue-100 text-blue-700" },
};

export default function DashboardBookings() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<any>(null);

  const { data: bookings = [], isLoading } = useListBookings(
    filter !== "all" ? { status: filter } : undefined,
    { query: { queryKey: getListBookingsQueryKey(filter !== "all" ? { status: filter } : undefined) } }
  );
  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListBookingsQueryKey() });

  const updateBooking = useUpdateBooking({ mutation: { onSuccess: () => { invalidate(); toast({ title: "تم تحديث الحجز" }); } } });
  const deleteBooking = useDeleteBooking({ mutation: { onSuccess: () => { invalidate(); toast({ title: "تم حذف الحجز" }); } } });

  const filters = [
    { key: "all", label: "الكل" },
    { key: "pending", label: "معلقة" },
    { key: "confirmed", label: "مؤكدة" },
    { key: "completed", label: "مكتملة" },
    { key: "cancelled", label: "ملغية" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-[hsl(222_47%_11%)]">إدارة الحجوزات</h1>
            <p className="text-gray-500 text-sm mt-1">{bookings.length} حجز</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === f.key ? "bg-[hsl(222_47%_11%)] text-white" : "bg-white text-gray-600 border hover:bg-gray-50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <Card className="border-0 shadow-md overflow-hidden">
          {isLoading ? (
            <div className="p-6 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-14 bg-gray-100 rounded animate-pulse" />)}
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-12 text-center">
              <Calendar className="h-10 w-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">لا توجد حجوزات</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[hsl(222_47%_11%)/5] border-b border-gray-100">
                  <tr className="text-right">
                    <th className="px-4 py-3 font-bold text-gray-700">العميل</th>
                    <th className="px-4 py-3 font-bold text-gray-700">السيارة</th>
                    <th className="px-4 py-3 font-bold text-gray-700">التاريخ</th>
                    <th className="px-4 py-3 font-bold text-gray-700">الإجمالي</th>
                    <th className="px-4 py-3 font-bold text-gray-700">الحالة</th>
                    <th className="px-4 py-3 font-bold text-gray-700">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {bookings.map((b) => {
                    const st = STATUS_LABELS[b.status] || { label: b.status, class: "bg-gray-100 text-gray-600" };
                    return (
                      <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="font-medium text-[hsl(222_47%_11%)]">{b.customerName}</div>
                          <div className="text-xs text-gray-400">{b.customerPhone}</div>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{b.carName || `#${b.carId}`}</td>
                        <td className="px-4 py-3 text-gray-500 text-xs">{b.startDate} → {b.endDate}</td>
                        <td className="px-4 py-3 font-bold text-[hsl(222_47%_11%)]">{b.totalPrice ? `${b.totalPrice} ريال` : "—"}</td>
                        <td className="px-4 py-3">
                          <select
                            value={b.status}
                            onChange={(e) => updateBooking.mutate({ id: b.id, data: { status: e.target.value } })}
                            className={`text-xs font-medium px-2 py-1 rounded-full border-0 cursor-pointer ${st.class}`}
                          >
                            {Object.entries(STATUS_LABELS).map(([k, v]) => (
                              <option key={k} value={k}>{v.label}</option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <Button size="sm" variant="outline" className="h-7 w-7 p-0" onClick={() => setSelected(b)}>
                              <Eye className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              size="sm" variant="outline"
                              className="h-7 w-7 p-0 border-red-200 text-red-500 hover:bg-red-50"
                              onClick={() => { if (confirm("حذف الحجز؟")) deleteBooking.mutate({ id: b.id }); }}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {selected && (
        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent dir="rtl">
            <DialogHeader>
              <DialogTitle className="font-black">تفاصيل الحجز #{selected.id}</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 text-sm mt-2">
              {[
                ["الاسم", selected.customerName],
                ["الجوال", selected.customerPhone],
                ["البريد", selected.customerEmail || "—"],
                ["السيارة", selected.carName || `#${selected.carId}`],
                ["من", selected.startDate],
                ["إلى", selected.endDate],
                ["عدد الأيام", selected.totalDays ?? "—"],
                ["الإجمالي", selected.totalPrice ? `${selected.totalPrice} ريال` : "—"],
                ["الملاحظات", selected.notes || "—"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500 font-medium">{k}</span>
                  <span className="text-[hsl(222_47%_11%)] font-medium">{v}</span>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </DashboardLayout>
  );
}
