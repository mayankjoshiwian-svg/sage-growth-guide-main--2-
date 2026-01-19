import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, TrendingDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

const stocksData: Stock[] = [
  { symbol: "RELIANCE", name: "Reliance Industries", price: 2847.55, change: 42.30, changePercent: 1.51 },
  { symbol: "TCS", name: "Tata Consultancy", price: 4123.80, change: -28.45, changePercent: -0.69 },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: 1678.25, change: 15.80, changePercent: 0.95 },
  { symbol: "INFY", name: "Infosys Ltd", price: 1892.40, change: 23.15, changePercent: 1.24 },
  { symbol: "ICICIBANK", name: "ICICI Bank", price: 1245.60, change: -8.90, changePercent: -0.71 },
  { symbol: "SBIN", name: "State Bank of India", price: 789.35, change: 12.45, changePercent: 1.60 },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", price: 1567.80, change: 34.20, changePercent: 2.23 },
  { symbol: "ITC", name: "ITC Limited", price: 498.25, change: 5.65, changePercent: 1.15 },
];

const StockCard = ({ stock, index }: { stock: Stock; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isPositive = stock.change >= 0;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="group glass-card rounded-2xl p-5 hover-lift cursor-pointer"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="font-display font-bold text-foreground">{stock.symbol}</p>
          <p className="text-xs text-muted-foreground truncate max-w-[120px]">{stock.name}</p>
        </div>
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            isPositive ? "bg-primary/10" : "bg-destructive/10"
          }`}
        >
          {isPositive ? (
            <TrendingUp className="w-4 h-4 text-primary" />
          ) : (
            <TrendingDown className="w-4 h-4 text-destructive" />
          )}
        </div>
      </div>

      {/* Mini Chart */}
      <div className="h-12 mb-4 overflow-hidden">
        <svg viewBox="0 0 100 40" className="w-full h-full">
          <defs>
            <linearGradient id={`gradient-${stock.symbol}`} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isPositive ? "hsl(160 84% 39%)" : "hsl(0 84% 60%)"}
                stopOpacity="0.3"
              />
              <stop
                offset="100%"
                stopColor={isPositive ? "hsl(160 84% 39%)" : "hsl(0 84% 60%)"}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d={isPositive 
              ? "M0 35 Q 10 32, 20 28 T 40 22 T 60 18 T 80 10 T 100 5 V 40 H 0 Z"
              : "M0 10 Q 10 15, 20 18 T 40 25 T 60 28 T 80 32 T 100 35 V 40 H 0 Z"
            }
            fill={`url(#gradient-${stock.symbol})`}
          />
          <path
            d={isPositive 
              ? "M0 35 Q 10 32, 20 28 T 40 22 T 60 18 T 80 10 T 100 5"
              : "M0 10 Q 10 15, 20 18 T 40 25 T 60 28 T 80 32 T 100 35"
            }
            fill="none"
            stroke={isPositive ? "hsl(160 84% 39%)" : "hsl(0 84% 60%)"}
            strokeWidth="2"
            className="group-hover:stroke-[3px] transition-all"
          />
        </svg>
      </div>

      <div className="flex items-end justify-between">
        <p className="text-2xl font-display font-bold text-foreground">
          ₹{stock.price.toLocaleString()}
        </p>
        <div className={`text-right ${isPositive ? "text-primary" : "text-destructive"}`}>
          <p className="text-sm font-semibold">
            {isPositive ? "+" : ""}{stock.change.toFixed(2)}
          </p>
          <p className="text-xs opacity-80">
            {isPositive ? "+" : ""}{stock.changePercent.toFixed(2)}%
          </p>
        </div>
      </div>
    </div>
  );
};

const StockTickerSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-secondary/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary/10 to-transparent" />
      </div>

      <div className="container-custom relative z-10">
        <div ref={titleRef} className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Live Market Data
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Market Pulse
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real-time insights into India's top-performing stocks. Stay informed with live market data and trends.
          </p>
          
          {/* Live Indicator */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
            </span>
            <span className="text-sm text-muted-foreground">
              Last updated: {currentTime.toLocaleTimeString("en-IN")}
            </span>
          </div>
        </div>

        {/* Stock Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stocksData.map((stock, index) => (
            <StockCard key={stock.symbol} stock={stock} index={index} />
          ))}
        </div>

        {/* Ticker Tape */}
        <div className="mt-16 overflow-hidden rounded-2xl bg-foreground/5 border border-border/50">
          <div className="flex animate-ticker">
            {[...stocksData, ...stocksData].map((stock, index) => (
              <div
                key={`${stock.symbol}-${index}`}
                className="flex items-center gap-4 px-8 py-4 border-r border-border/30 whitespace-nowrap"
              >
                <span className="font-semibold text-foreground">{stock.symbol}</span>
                <span className="text-muted-foreground">₹{stock.price.toLocaleString()}</span>
                <span className={stock.change >= 0 ? "text-primary" : "text-destructive"}>
                  {stock.change >= 0 ? "+" : ""}{stock.changePercent.toFixed(2)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StockTickerSection;
