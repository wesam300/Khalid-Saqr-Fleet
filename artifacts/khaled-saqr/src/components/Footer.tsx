import { Link } from "wouter";
import { Car, Phone, MapPin, Clock, Mail } from "lucide-react";
import { useGetContent } from "@workspace/api-client-react";

export default function Footer() {
  const { data: content } = useGetContent();

  return (
    <footer className="bg-[hsl(222_47%_8%)] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Car className="h-7 w-7 text-[hsl(43_75%_50%)]" />
              <div>
                <div className="text-white font-bold text-lg">شركة خالد صقر</div>
                <div className="text-[hsl(43_75%_50%)] text-xs">لتأجير السيارات</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              {content?.aboutText || "نوفر أفضل السيارات بأعلى معايير الجودة في المملكة العربية السعودية."}
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "الرئيسية" },
                { href: "/cars", label: "أسطول السيارات" },
                { href: "/booking", label: "احجز الآن" },
                { href: "/contact", label: "تواصل معنا" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[hsl(43_75%_50%)] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-sm">
              {content?.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[hsl(43_75%_50%)] shrink-0" />
                  <a href={`tel:${content.phone}`} className="hover:text-white">{content.phone}</a>
                </li>
              )}
              {content?.email && (
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[hsl(43_75%_50%)] shrink-0" />
                  <a href={`mailto:${content.email}`} className="hover:text-white">{content.email}</a>
                </li>
              )}
              {content?.address && (
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[hsl(43_75%_50%)] shrink-0" />
                  <span>{content.address}</span>
                </li>
              )}
              {content?.workingHours && (
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[hsl(43_75%_50%)] shrink-0" />
                  <span>{content.workingHours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <p className="text-center text-xs text-gray-500">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} شركة خالد صقر لتأجير السيارات
        </p>
      </div>
    </footer>
  );
}
