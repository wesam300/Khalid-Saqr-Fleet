import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Cars from "@/pages/Cars";
import CarDetail from "@/pages/CarDetail";
import BookingPage from "@/pages/BookingPage";
import Contact from "@/pages/Contact";
import Dashboard from "@/pages/dashboard/Dashboard";
import DashboardCars from "@/pages/dashboard/DashboardCars";
import DashboardBookings from "@/pages/dashboard/DashboardBookings";
import DashboardTestimonials from "@/pages/dashboard/DashboardTestimonials";
import DashboardContent from "@/pages/dashboard/DashboardContent";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/cars" component={Cars} />
      <Route path="/cars/:id" component={CarDetail} />
      <Route path="/booking" component={BookingPage} />
      <Route path="/contact" component={Contact} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/dashboard/cars" component={DashboardCars} />
      <Route path="/dashboard/bookings" component={DashboardBookings} />
      <Route path="/dashboard/testimonials" component={DashboardTestimonials} />
      <Route path="/dashboard/content" component={DashboardContent} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
