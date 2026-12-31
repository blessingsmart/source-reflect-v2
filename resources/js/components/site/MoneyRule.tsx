import { ShieldCheck } from 'lucide-react';

export default function MoneyRule({ rules, compact = false }: { rules: string[]; compact?: boolean }) {
    return (
        <section className="bg-brand-forest text-white" aria-labelledby="money-rule">
            <div className={`wrap ${compact ? 'py-14' : 'py-20'}`}>
                <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
                    <div>
                        <span className="eyebrow !text-brand-gold-bright">How your money is protected</span>
                        <h2 id="money-rule" className="mt-3 text-3xl font-semibold !text-white md:text-4xl">
                            Your money stays yours. Setudown never holds rent.
                        </h2>
                        <p className="mt-4 text-lg leading-relaxed text-white/80">
                            The biggest fear of anyone moving to Lagos from a distance is sending money to someone they cannot see. These rules are
                            written into every quote and agreement.
                        </p>
                    </div>
                    <ul className="space-y-4">
                        {rules.map((rule) => (
                            <li
                                key={rule}
                                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-[15px] leading-relaxed text-white/90"
                            >
                                <ShieldCheck className="text-brand-gold-bright mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                                <span>{rule}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
