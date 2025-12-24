import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Building2,
  Users,
  Calendar,
  Shield,
  Zap,
  ArrowRight,
  ChevronRight,
  Globe,
  Lock
} from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background selection:bg-accent/30 overflow-x-hidden">
      {/* Navbar Minimaliste */}
      <nav className="absolute top-0 w-full z-50 border-b border-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-accent/20">
              <Zap className="w-6 h-6 text-accent-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-white tracking-tight">UniSchedule</span>
          </div>
          <Button 
            variant="ghost" 
            className="text-white hover:bg-white/10"
            onClick={() => navigate('/auth')}
          >
            Portail Administration
          </Button>
        </div>
      </nav>

      {/* Hero Section - Ultra Professionnelle */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background avec overlay complexe */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 backdrop-blur-md mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent-foreground">
                Système Certifié 2025
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] mb-8 tracking-tighter">
              L'excellence dans la <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent/50">
                Planification.
              </span>
            </h1>

            <p className="text-xl text-white/70 max-w-2xl mb-10 leading-relaxed font-light">
              Déployez une infrastructure de planification intelligente. Évitez les conflits logistiques, 
              optimisez l'occupation des salles et offrez une expérience fluide à vos 13,000 étudiants.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Button
                size="xl"
                onClick={() => navigate('/auth')}
                className="bg-accent text-accent-foreground hover:scale-105 transition-all px-8 shadow-2xl shadow-accent/20"
              >
                Commencer maintenant
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="xl"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 backdrop-blur-sm"
              >
                Consulter la documentation
              </Button>
            </div>

            {/* Stats Flottantes */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-white/10">
              {[
                { label: "Temps de calcul", value: "< 45s" },
                { label: "Précision", value: "100%" },
                { label: "Salles gérées", value: "150+" },
                { label: "Disponibilité", value: "99.9%" },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-white/50">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-4">Pourquoi nous choisir ?</h2>
              <p className="text-4xl font-bold tracking-tight">
                Une technologie conçue pour les institutions modernes.
              </p>
            </div>
            <p className="text-muted-foreground max-w-xs">
              Notre moteur d'optimisation traite des variables complexes pour garantir l'équité et l'efficacité.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Shield,
                title: "Sécurité de Niveau Bancaire",
                desc: "Protection totale des données des étudiants et des enseignants avec chiffrement de bout en bout."
              },
              {
                icon: Globe,
                title: "Accessibilité Multi-site",
                desc: "Gérez plusieurs campus simultanément avec une synchronisation en temps réel des ressources."
              },
              {
                icon: Lock,
                title: "Conformité Académique",
                desc: "Respect strict des contraintes réglementaires et des conventions collectives enseignantes."
              }
            ].map((item, i) => (
              <div key={i} className="group cursor-default">
                <div className="mb-6 inline-block p-4 rounded-2xl bg-secondary group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                <div className="mt-4 flex items-center text-accent font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
                Prêt à transformer votre gestion académique ?
              </h2>
              <Button
                size="xl"
                onClick={() => navigate('/auth')}
                className="bg-white text-primary hover:bg-accent hover:text-accent-foreground transition-all rounded-full px-12"
              >
                Demander une démo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Pro */}
      <footer className="py-12 border-t">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all">
            <Zap className="w-5 h-5 text-accent" />
            <span className="font-bold tracking-tighter">UNISCHEDULE.</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary">Conditions</a>
            <a href="#" className="hover:text-primary">RGPD</a>
            <a href="#" className="hover:text-primary">Contact</a>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 – Développé pour l'excellence académique.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;