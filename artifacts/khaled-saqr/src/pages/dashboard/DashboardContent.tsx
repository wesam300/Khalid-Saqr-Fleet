import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Save, Globe } from "lucide-react";
import {
  useGetContent, useUpdateContent,
  getGetContentQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function DashboardContent() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: content, isLoading } = useGetContent({ query: { queryKey: getGetContentQueryKey() } });
  const [form, setForm] = useState({
    heroTitle: "", heroSubtitle: "", aboutText: "",
    phone: "", whatsapp: "", email: "",
    address: "", workingHours: "", instagramUrl: "", twitterUrl: "",
  });

  useEffect(() => {
    if (content) setForm({
      heroTitle: content.heroTitle || "",
      heroSubtitle: content.heroSubtitle || "",
      aboutText: content.aboutText || "",
      phone: content.phone || "",
      whatsapp: content.whatsapp || "",
      email: content.email || "",
      address: content.address || "",
      workingHours: content.workingHours || "",
      instagramUrl: content.instagramUrl || "",
      twitterUrl: content.twitterUrl || "",
    });
  }, [content]);

  const updateContent = useUpdateContent({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetContentQueryKey() });
        toast({ title: "تم حفظ التغييرات بنجاح" });
      },
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateContent.mutate({ data: form });
  };

  const f = (field: keyof typeof form, val: string) => setForm((p) => ({ ...p, [field]: val }));

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-2xl font-black text-[hsl(222_47%_11%)]">إدارة المحتوى</h1>
          <p className="text-gray-500 text-sm mt-1">تحديث محتوى الصفحة الرئيسية ومعلومات التواصل</p>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-16 bg-gray-200 rounded-xl animate-pulse" />)}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Hero Section */}
            <Card className="p-6 border-0 shadow-md">
              <h2 className="font-bold text-[hsl(222_47%_11%)] mb-4 flex items-center gap-2">
                <Globe className="h-5 w-5 text-[hsl(43_75%_50%)]" />
                قسم الهيرو (الصفحة الرئيسية)
              </h2>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">العنوان الرئيسي</Label>
                  <Input value={form.heroTitle} onChange={(e) => f("heroTitle", e.target.value)} placeholder="شركة خالد صقر لتأجير السيارات" />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">العنوان الفرعي</Label>
                  <Input value={form.heroSubtitle} onChange={(e) => f("heroSubtitle", e.target.value)} placeholder="أفضل تجربة تأجير سيارات..." />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">نص عن الشركة</Label>
                  <Textarea value={form.aboutText} onChange={(e) => f("aboutText", e.target.value)} rows={3} placeholder="وصف الشركة الذي يظهر في التذييل..." />
                </div>
              </div>
            </Card>

            {/* Contact Info */}
            <Card className="p-6 border-0 shadow-md">
              <h2 className="font-bold text-[hsl(222_47%_11%)] mb-4">معلومات التواصل</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">رقم الهاتف</Label>
                  <Input value={form.phone} onChange={(e) => f("phone", e.target.value)} placeholder="+966500000000" />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">رقم واتساب</Label>
                  <Input value={form.whatsapp} onChange={(e) => f("whatsapp", e.target.value)} placeholder="+966500000000" />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">البريد الإلكتروني</Label>
                  <Input type="email" value={form.email} onChange={(e) => f("email", e.target.value)} placeholder="info@example.com" />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">ساعات العمل</Label>
                  <Input value={form.workingHours} onChange={(e) => f("workingHours", e.target.value)} placeholder="السبت - الخميس: 8ص - 10م" />
                </div>
                <div className="sm:col-span-2">
                  <Label className="text-sm font-medium mb-1.5 block">العنوان</Label>
                  <Input value={form.address} onChange={(e) => f("address", e.target.value)} placeholder="الرياض، المملكة العربية السعودية" />
                </div>
              </div>
            </Card>

            {/* Social Media */}
            <Card className="p-6 border-0 shadow-md">
              <h2 className="font-bold text-[hsl(222_47%_11%)] mb-4">وسائل التواصل الاجتماعي</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">انستغرام</Label>
                  <Input value={form.instagramUrl} onChange={(e) => f("instagramUrl", e.target.value)} placeholder="https://instagram.com/..." />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">تويتر / X</Label>
                  <Input value={form.twitterUrl} onChange={(e) => f("twitterUrl", e.target.value)} placeholder="https://twitter.com/..." />
                </div>
              </div>
            </Card>

            <Button
              type="submit"
              disabled={updateContent.isPending}
              className="w-full sm:w-auto bg-[hsl(43_75%_50%)] hover:bg-[hsl(43_75%_42%)] text-[hsl(222_47%_11%)] font-bold px-10 gap-2"
            >
              <Save className="h-4 w-4" />
              {updateContent.isPending ? "جاري الحفظ..." : "حفظ التغييرات"}
            </Button>
          </form>
        )}
      </div>
    </DashboardLayout>
  );
}
