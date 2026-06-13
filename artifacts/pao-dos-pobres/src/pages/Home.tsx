import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Heart, Users, Home as HomeIcon, GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-foreground">
          <img 
            src="/images/hero.png" 
            alt="Children playing in a warm institution" 
            className="w-full h-full object-cover opacity-50 mix-blend-overlay"
          />
        </div>
        
        <div className="relative z-10 container mx-auto px-6 max-w-5xl text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary-foreground backdrop-blur-md text-sm font-medium tracking-wide">
              130 Anos de História
            </span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-background leading-tight">
              Um lugar onde a <span className="text-primary italic">esperança</span> cresce.
            </h1>
            
            <p className="text-lg md:text-xl text-background/90 max-w-2xl mx-auto leading-relaxed">
              Acolhendo e educando mais de 1.400 crianças e adolescentes em situação de vulnerabilidade em Porto Alegre.
            </p>
            
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/como-ajudar">
                <span className="inline-flex items-center justify-center rounded-full text-base font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 cursor-pointer shadow-xl shadow-primary/20 gap-2">
                  <Heart className="w-5 h-5" />
                  Quero Ajudar
                </span>
              </Link>
              <Link href="/sobre">
                <span className="inline-flex items-center justify-center rounded-full text-base font-medium transition-colors bg-background/10 text-background hover:bg-background/20 h-14 px-8 cursor-pointer backdrop-blur-md border border-background/20 gap-2">
                  Conheça nossa história
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-background relative -mt-10 rounded-t-[3rem] z-20 shadow-2xl">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { icon: HomeIcon, num: "130", label: "Anos de história" },
              { icon: Users, num: "+1.400", label: "Atendidos diariamente" },
              { icon: GraduationCap, num: "5", label: "Programas sociais" },
              { icon: Heart, num: "4", label: "Unidades de acolhimento" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center rotate-3">
                  <stat.icon className="w-8 h-8 -rotate-3" />
                </div>
                <div>
                  <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground">{stat.num}</h3>
                  <p className="text-muted-foreground font-medium mt-1">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-6 max-w-4xl text-center space-y-8">
          <Heart className="w-12 h-12 text-accent mx-auto opacity-50" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif leading-tight text-foreground">
            "O atendimento de crianças e adolescentes em situação de risco e vulnerabilidade sociais, potencializando o seu desenvolvimento integral, numa perspectiva solidária."
          </h2>
          <p className="text-primary font-medium tracking-widest uppercase text-sm">Nossa Missão</p>
        </div>
      </section>
    </div>
  );
}
