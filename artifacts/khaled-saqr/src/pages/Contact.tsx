import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useGetContent, getGetContentQueryKey } from "@workspace/api-client-react";

export default function Contact() {
  const { data: content } = useGetContent({ query: { queryKey: getGetContentQueryKey() } });

  const contactItems = [
    {
      icon: <Phone className="h-6 w-6" />,
      label: "اتصل بنا",
      value: content?.phone || "+966500000000",
      href: `tel:${content?.phone || ""}`,
      desc: "متاح طوال أيام الأسبوع",
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      label: "واتساب",
      value: content?.whatsapp || "+966500000000",
      href: `https://wa.me/${(content?.whatsapp || "").replace(/\D/g, "")}`,
      desc: "رد سريع خلال دقائق",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      label: "البريد الإلكتروني",
      value: content?.email || "info@khalidsaqr.com",
      href: `mailto:${content?.email || ""}`,
      desc: "نرد خلال 24 ساعة",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      label: "العنوان",
      value: content?.address || "الرياض، المملكة العربية السعودية",
      href: "#",
      desc: "الموقع الرئيسي",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      label: "ساعات العمل",
      value: content?.workingHours || "السبت - الخميس: 8ص - 10م",
      href: "#",
      desc: "الجمعة: 2م - 10م",
    },
  ];

  return (
    <div className="min-h-screen bg-[hsl(36_25%_97%)]" dir="rtl">
      <Navbar />
      <div className="pt-16">
        <div className="bg-[hsl(222_47%_11%)] text-white py-16 px-4 text-center">
          <div className="text-sm font-bold text-[hsl(43_75%_50%)] mb-2 uppercase tracking-wider">التواصل</div>
          <h1 className="text-4xl font-black mb-3">تواصل معنا</h1>
          <p className="text-gray-400 max-w-xl mx-auto">نحن هنا لمساعدتك في أي وقت. تواصل معنا عبر أي من القنوات التالية</p>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {contactItems.map((item, i) => (
              <a key={i} href={item.href} target={item.href.startsWith("http") ? "_blank" : "_self"} rel="noopener noreferrer" className="block group">
                <Card className="p-6 border-0 shadow-md hover:shadow-xl transition-all duration-300 h-full group-hover:border-[hsl(43_75%_50%)/30] group-hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 bg-[hsl(222_47%_11%)] text-[hsl(43_75%_50%)] rounded-xl">
                      {item.icon}
                    </div>
                    <span className="font-bold text-[hsl(222_47%_11%)]">{item.label}</span>
                  </div>
                  <p className="font-medium text-gray-800 mb-1">{item.value}</p>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </Card>
              </a>
            ))}
          </div>

          <Card className="p-8 border-0 shadow-xl text-center bg-[hsl(222_47%_11%)] text-white">
            <h2 className="text-2xl font-black mb-3">هل تحتاج مساعدة فورية؟</h2>
            <p className="text-gray-400 mb-6">تواصل معنا عبر واتساب للحصول على رد سريع</p>
            <a
              href={`https://wa.me/${(content?.whatsapp || "966500000000").replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-[hsl(43_75%_50%)] hover:bg-[hsl(43_75%_42%)] text-[hsl(222_47%_11%)] font-black px-12 gap-2">
                <MessageCircle className="h-5 w-5" />
                تواصل عبر واتساب
              </Button>
            </a>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
