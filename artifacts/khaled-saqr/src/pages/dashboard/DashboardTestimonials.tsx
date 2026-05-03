import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Star, MessageSquare } from "lucide-react";
import {
  useListTestimonials, useDeleteTestimonial,
  getListTestimonialsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-3.5 w-3.5 ${i < rating ? "fill-[hsl(43_75%_50%)] text-[hsl(43_75%_50%)]" : "text-gray-200"}`} />
      ))}
    </div>
  );
}

export default function DashboardTestimonials() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: testimonials = [], isLoading } = useListTestimonials({
    query: { queryKey: getListTestimonialsQueryKey() },
  });

  const deleteTestimonial = useDeleteTestimonial({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListTestimonialsQueryKey() });
        toast({ title: "تم حذف التقييم" });
      },
    },
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[hsl(222_47%_11%)]">آراء العملاء</h1>
          <p className="text-gray-500 text-sm mt-1">{testimonials.length} تقييم</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-36 bg-gray-200 rounded-xl animate-pulse" />)}
          </div>
        ) : testimonials.length === 0 ? (
          <Card className="p-12 text-center border-0 shadow-md">
            <MessageSquare className="h-10 w-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">لا توجد تقييمات بعد</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {testimonials.map((t) => (
              <Card key={t.id} className="p-5 border-0 shadow-md hover:shadow-lg transition-shadow relative">
                <Button
                  size="sm"
                  variant="outline"
                  className="absolute top-3 left-3 h-7 w-7 p-0 border-red-200 text-red-500 hover:bg-red-50"
                  onClick={() => { if (confirm("حذف هذا التقييم؟")) deleteTestimonial.mutate({ id: t.id }); }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
                <StarRating rating={t.rating} />
                <p className="text-gray-600 text-sm mt-3 mb-4 leading-relaxed line-clamp-3">"{t.comment}"</p>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-[hsl(43_75%_50%)] flex items-center justify-center text-[hsl(222_47%_11%)] font-bold text-xs">
                    {t.customerName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-xs text-[hsl(222_47%_11%)]">{t.customerName}</div>
                    {t.city && <div className="text-xs text-gray-400">{t.city}</div>}
                  </div>
                </div>
                {t.createdAt && (
                  <div className="text-xs text-gray-300 mt-2">
                    {new Date(t.createdAt).toLocaleDateString("ar-SA")}
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
