import { HeartHandshake, Lock, PhoneCall, ShieldCheck, Users } from 'lucide-react';

interface ResourcesViewProps {
  onBackHome: () => void;
}

export function ResourcesView({ onBackHome }: ResourcesViewProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-[#E85D2C]">
          Fil rouge pédagogique · Respect &amp; Entraide
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#18222F]">
          Apprendre le français et mieux vivre ensemble
        </h1>
        <p className="text-base text-[#475569] leading-relaxed">
          Sur Plume CM2, tous les exercices travaillent les compétences officielles du programme
          de français de CM2 à travers des histoires et des phrases du quotidien scolaire qui
          encouragent le respect, l’écoute et la solidarité.
        </p>
      </header>

      {/* Practical anti-bullying guidance for 10-11 year olds */}
      <section className="rounded-3xl bg-[#FEF2ED] border border-[#F7C9B8] p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5">
          <HeartHandshake size={24} className="text-[#C2461B]" />
          <h2 className="font-display text-2xl font-bold text-[#18222F]">
            Face aux moqueries ou au harcèlement : les 3 bons réflexes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-[#F3D5C9] p-5 space-y-2">
            <h3 className="font-display text-base font-bold text-[#18222F]">
              1. Ne jamais rester seul
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Si tu subis des moqueries répétées ou de l’exclusion, ce n’est jamais de ta faute.
              Parle-en rapidement à un adulte de confiance : tes parents, ton enseignant, la
              direction ou un animateur.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#F3D5C9] p-5 space-y-2">
            <h3 className="font-display text-base font-bold text-[#18222F]">
              2. Être un témoin solidaire
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Quand tu vois un camarade isolé ou embêté, ne ris pas et ne relaie pas les rumeurs.
              Viens t’asseoir près de lui, propose-lui de jouer et préviens un adulte.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#F3D5C9] p-5 space-y-2">
            <h3 className="font-display text-base font-bold text-[#18222F]">
              3. Appeler le 3018
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              En France, le <strong>3018</strong> est le numéro national gratuit, anonyme et
              confidentiel pour les élèves et les parents confrontés au harcèlement ou au
              cyberharcèlement.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#F3D5C9] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <PhoneCall size={20} className="text-[#E85D2C] shrink-0" />
            <p className="text-sm text-[#18222F]">
              <strong>Numéro national 3018</strong> — Gratuit, anonyme et confidentiel, 7j/7 de 9h à 23h.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy & Anonymity Guarantee */}
      <section className="rounded-3xl bg-white border border-[#E5E8E0] p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck size={24} className="text-[#4B8B1E]" />
          <h2 className="font-display text-2xl font-bold text-[#18222F]">
            Protection des élèves et anonymat total
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#FAFBF8] border border-[#E6E9E1] p-5 space-y-1.5">
            <h3 className="font-display text-base font-bold text-[#18222F] flex items-center gap-2">
              <Lock size={16} className="text-[#4B8B1E]" />
              Aucune donnée personnelle
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Aucun nom, prénom, adresse e-mail ou mot de passe n’est demandé. Les progrès et les
              badges sont enregistrés uniquement dans la mémoire locale de ton navigateur.
            </p>
          </div>
          <div className="rounded-2xl bg-[#FAFBF8] border border-[#E6E9E1] p-5 space-y-1.5">
            <h3 className="font-display text-base font-bold text-[#18222F] flex items-center gap-2">
              <Users size={16} className="text-[#17A2A8]" />
              Progresser sans pression
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Il n’existe ni classement public, ni comparaison entre élèves, ni messagerie. Chaque
              élève apprend à son rythme et est récompensé pour sa persévérance.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onBackHome}
            className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-[#18222F] hover:bg-[#2B3A4E] transition-colors cursor-pointer"
          >
            Retourner aux domaines de français
          </button>
        </div>
      </section>
    </div>
  );
}
