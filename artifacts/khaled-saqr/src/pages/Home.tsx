import { Link } from "wouter";
import { ArrowLeft, Star, Shield, Clock, Award, ChevronLeft, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  useListCars,
  useListTestimonials,
  useGetContent,
  getListCarsQueryKey,
  getListTestimonialsQueryKey,
  getGetContentQueryKey,
} from "@workspace/api-client-react";

const GOLD = "hsl(43, 75%, 50%)";
const NAVY = "hsl(222, 47%, 11%)";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < rating ? "fill-[hsl(43_75%_50%)] text-[hsl(43_75%_50%)]" : "text-gray-300"}`} />
      ))}
    </div>
  );
}

const CATEGORIES: Record<string, string> = {
  sedan: "سيدان",
  suv: "SUV",
  luxury: "فاخرة",
  economy: "اقتصادية",
  pickup: "بيك آب",
};

export default function Home() {
  const { data: cars = [] } = useListCars(undefined, { query: { queryKey: getListCarsQueryKey() } });
  const { data: testimonials = [] } = useListTestimonials({ query: { queryKey: getListTestimonialsQueryKey() } });
  const { data: content } = useGetContent({ query: { queryKey: getGetContentQueryKey() } });

  const featuredCars = cars.filter((c) => c.available).slice(0, 4);

  return (
    <div className="min-h-screen" dir="rtl">
      <Navbar />

      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center justify-center text-white overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${NAVY} 0%, hsl(222,47%,18%) 50%, hsl(222,47%,11%) 100%)` }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[hsl(222_47%_11%)/80]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6 border border-white/20">
              <span className="h-2 w-2 bg-[hsl(43_75%_50%)] rounded-full animate-pulse" />
              متاح الآن — تأجير فوري
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
              {content?.heroTitle || "شركة خالد صقر"}{" "}
              <span style={{ color: GOLD }}>لتأجير السيارات</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-lg">
              {content?.heroSubtitle || "أفضل تجربة تأجير سيارات في المملكة العربية السعودية — أحدث السيارات، أفضل الأسعار، خدمة 24/7"}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/cars">
                <Button size="lg" className="bg-[hsl(43_75%_50%)] hover:bg-[hsl(43_75%_42%)] text-[hsl(222_47%_11%)] font-bold px-8 text-base gap-2">
                  استعرض السيارات
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/booking">
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 font-bold px-8 text-base">
                  احجز الآن
                </Button>
              </Link>
            </div>
            <div className="flex gap-8 mt-10">
              <div className="text-center">
                <div className="text-3xl font-black" style={{ color: GOLD }}>{cars.length}+</div>
                <div className="text-xs text-gray-400 mt-1">سيارة متاحة</div>
              </div>
              <div className="w-px bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-black" style={{ color: GOLD }}>500+</div>
                <div className="text-xs text-gray-400 mt-1">عميل سعيد</div>
              </div>
              <div className="w-px bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-black" style={{ color: GOLD }}>5+</div>
                <div className="text-xs text-gray-400 mt-1">سنوات خبرة</div>
              </div>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <img
              src="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=700"
              alt="سيارة فاخرة"
              className="rounded-2xl shadow-2xl w-full object-cover max-h-96"
              style={{ boxShadow: `0 30px 80px hsl(43 75% 50% / 0.3)` }}
            />
            <div className="absolute -bottom-4 -right-4 bg-[hsl(43_75%_50%)] text-[hsl(222_47%_11%)] rounded-xl p-4 font-bold shadow-xl">
              <div className="text-2xl">250+</div>
              <div className="text-xs">ريال / يوم</div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronLeft className="h-6 w-6 text-white/50 rotate-90" />
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="text-sm font-bold text-[hsl(43_75%_50%)] mb-2 uppercase tracking-wider">لماذا نحن</div>
            <h2 className="text-3xl sm:text-4xl font-black text-[hsl(222_47%_11%)]">مميزاتنا التي تجعلنا الأفضل</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Shield className="h-8 w-8" />, title: "سيارات مؤمنة", desc: "جميع سياراتنا مؤمنة تأمينًا شاملًا لراحة بالك" },
              { icon: <Clock className="h-8 w-8" />, title: "خدمة 24/7", desc: "فريق دعم متوفر على مدار الساعة لمساعدتك" },
              { icon: <Award className="h-8 w-8" />, title: "أسعار تنافسية", desc: "أفضل الأسعار في السوق مع جودة لا تُضاهى" },
              { icon: <Star className="h-8 w-8" />, title: "سيارات حديثة", desc: "أحدث الموديلات من أبرز العلامات التجارية العالمية" },
            ].map((f, i) => (
              <div key={i} className="group text-center p-6 rounded-2xl border border-gray-100 hover:border-[hsl(43_75%_50%)/30] hover:shadow-lg transition-all duration-300">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-[hsl(222_47%_11%)/5] rounded-xl text-[hsl(222_47%_11%)] group-hover:bg-[hsl(43_75%_50%)] group-hover:text-[hsl(222_47%_11%)] transition-colors">
                    {f.icon}
                  </div>
                </div>
                <h3 className="font-bold text-[hsl(222_47%_11%)] mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-20 bg-[hsl(36_25%_97%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="text-sm font-bold text-[hsl(43_75%_50%)] mb-2 uppercase tracking-wider">أسطولنا</div>
              <h2 className="text-3xl sm:text-4xl font-black text-[hsl(222_47%_11%)]">أبرز سياراتنا</h2>
            </div>
            <Link href="/cars">
              <Button variant="outline" className="border-[hsl(222_47%_11%)] text-[hsl(222_47%_11%)] hover:bg-[hsl(222_47%_11%)] hover:text-white gap-2">
                عرض الكل
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCars.map((car) => (
              <Link key={car.id} href={`/cars/${car.id}`}>
                <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-md">
                  <div className="relative overflow-hidden h-44">
                    <img
                      src={car.imageUrl || "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400"}
                      alt={car.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-[hsl(43_75%_50%)] text-[hsl(222_47%_11%)] font-bold text-xs">
                        {CATEGORIES[car.category] || car.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[hsl(222_47%_11%)] mb-1">{car.name}</h3>
                    <p className="text-xs text-gray-500 mb-3">{car.brand} • {car.year}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl font-black text-[hsl(222_47%_11%)]">{car.dailyRate}</span>
                        <span className="text-xs text-gray-400 mr-1">ريال/يوم</span>
                      </div>
                      <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">متاح</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-20 bg-[hsl(222_47%_11%)] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <div className="text-sm font-bold text-[hsl(43_75%_50%)] mb-2 uppercase tracking-wider">آراء العملاء</div>
              <h2 className="text-3xl sm:text-4xl font-black">ماذا يقول عملاؤنا</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((t) => (
                <div key={t.id} className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-[hsl(43_75%_50%)/40] transition-colors">
                  <StarRating rating={t.rating} />
                  <p className="text-gray-300 mt-4 mb-5 text-sm leading-relaxed">"{t.comment}"</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[hsl(43_75%_50%)] flex items-center justify-center text-[hsl(222_47%_11%)] font-bold text-sm">
                      {t.customerName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{t.customerName}</div>
                      {t.city && <div className="text-gray-500 text-xs">{t.city}</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-[hsl(43_75%_50%)]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-[hsl(222_47%_11%)] mb-4">
            جاهز للانطلاق؟
          </h2>
          <p className="text-[hsl(222_47%_20%)] mb-8 text-lg">
            احجز سيارتك الآن ونوصلها لك أينما كنت في المملكة
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/booking">
              <Button size="lg" className="bg-[hsl(222_47%_11%)] hover:bg-[hsl(222_47%_18%)] text-white font-bold px-10 text-base">
                احجز الآن
              </Button>
            </Link>
            {content?.whatsapp && (
              <a href={`https://wa.me/${content.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-[hsl(222_47%_11%)/40] text-[hsl(222_47%_11%)] hover:bg-[hsl(222_47%_11%)/10] font-bold px-10 text-base gap-2">
                  <MessageCircle className="h-5 w-5" />
                  واتساب
                </Button>
              </a>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
