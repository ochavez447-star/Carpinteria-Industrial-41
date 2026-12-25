import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
    FaWhatsapp,
    FaArrowDown,
    FaRulerCombined,
    FaLayerGroup,
    FaCube,
    FaClock,
    FaDoorOpen,
    FaUtensils,
    FaTools,
    FaBuilding,
    FaCheck,
    FaFileAlt,
    FaCut,
    FaBoxOpen,
    FaPaperPlane,
    FaDraftingCompass,
} from 'react-icons/fa';
import { FiMail, FiMapPin, FiArrowRight, FiCheckCircle } from 'react-icons/fi';

const WHATSAPP_NUMBER = '525585814258';
const HERO_WHATSAPP_URL =
    'https://wa.me/525585814258?text=Hola%20Madera%20Precisa%2C%20me%20interesa%20cotizar%20maquila%20CNC%20B2B%20en%20Monterrey';

const QUICK_SPECS = [
    {
        icon: FaRulerCombined,
        title: 'Cama completa CNC industrial',
        detail: '2440 × 1220 mm',
    },
    {
        icon: FaLayerGroup,
        title: 'MDF, melamina y triplay',
        detail: 'Corte limpio y repetible',
    },
    {
        icon: FaCube,
        title: 'Desde 1 proyecto o pieza piloto',
        detail: 'Sin mínimos restrictivos',
    },
    {
        icon: FaClock,
        title: 'Cotización en menos de 24 h hábiles',
        detail: 'Por proyecto o por tablero',
    },
];

const AUDIENCE_CARDS = [
    {
        number: '01',
        title: 'Closets y Vestidores',
        description:
            'Despiece y corte exacto de laterales, entrepaños, islas y cajoneras a medida.',
        icon: FaDoorOpen,
    },
    {
        number: '02',
        title: 'Cocinas Integrales',
        description:
            'Módulos repetitivos, perforaciones de bisagras/correderas y ranurados precisos.',
        icon: FaUtensils,
    },
    {
        number: '03',
        title: 'Carpinterías PyME',
        description:
            'Subcontratación de picos de trabajo para cumplir entregas sin saturar tu taller ni crecer nómina fija.',
        icon: FaTools,
    },
    {
        number: '04',
        title: 'Talleres y Despachos',
        description:
            'Mobiliario comercial, piezas especiales y lotes pequeños o medianos con acabados consistentes.',
        icon: FaBuilding,
    },
];

const PROCESS_STEPS = [
    {
        step: '01',
        title: 'Envías tu proyecto',
        description: 'Comparte foto, boceto, medidas o archivo DXF por WhatsApp.',
        icon: FaWhatsapp,
    },
    {
        step: '02',
        title: 'Despiece técnico',
        description: 'Definimos la lista exacta de piezas, espesores y uniones.',
        icon: FaDraftingCompass,
    },
    {
        step: '03',
        title: 'Optimización y DXF',
        description: (
            <>
                Aplicamos <em>nesting</em> inteligente para aprovechar al máximo cada tablero y reducir merma.
            </>
        ),
        icon: FaFileAlt,
    },
    {
        step: '04',
        title: 'Corte CNC Industrial',
        description: 'Maquinado de alta precisión en nuestra cama completa en Monterrey.',
        icon: FaCut,
    },
    {
        step: '05',
        title: 'Entrega ordenada',
        description: 'Recibes tus piezas identificadas y listas para ensamblar.',
        icon: FaBoxOpen,
    },
];

const MODALITIES = [
    {
        id: 'Servicio Integral',
        name: 'Servicio Integral',
        recommended: true,
        tagline: 'Nos encargamos del material, despiece técnico, optimización y corte CNC.',
        rows: [
            {
                label: 'Material (MDF / Melamina / Triplay)',
                value: 'Incluido (comprado por pedido)',
            },
            {
                label: 'Despiece y archivo DXF',
                value: 'Incluido (desde foto, boceto o medidas)',
            },
            {
                label: 'Corte y mecanizado CNC',
                value: 'Incluido',
            },
            {
                label: 'Entrega',
                value: 'Piezas identificadas y listas para ensamblar',
            },
            {
                label: 'Condiciones',
                value: '70% de anticipo al autorizar (cubre material y arranque) y 30% contra entrega.',
            },
        ],
    },
    {
        id: 'Solo Maquila CNC',
        name: 'Solo Maquila CNC',
        recommended: false,
        tagline: 'Ideal si ya cuentas con tu tablero y buscas precisión y velocidad de corte.',
        rows: [
            {
                label: 'Material',
                value: 'Lo proporciona el cliente',
            },
            {
                label: 'Despiece y archivo DXF',
                value: 'Opcional / o archivo DXF del cliente',
            },
            {
                label: 'Corte y mecanizado CNC',
                value: 'Incluido',
            },
            {
                label: 'Entrega',
                value: 'Piezas listas para recoger en taller',
            },
        ],
    },
];

const PROJECT_TYPES = [
    'Closet',
    'Cocina',
    'Mobiliario comercial',
    'Corte especial',
];

const DXF_OPTIONS = [
    'Sí',
    'No, tengo foto o medidas',
];

export default function MaquilaB2B() {
    const [formData, setFormData] = useState({
        nombreTaller: '',
        modalidad: 'Servicio Integral',
        tipoProyecto: 'Closet',
        tieneDxf: 'No, tengo foto o medidas',
        comentarios: '',
    });

    useEffect(() => {
        window.scrollTo(0, 0);

        const prevTitle = document.title;
        document.title = 'Maquila CNC B2B en Monterrey | Madera Precisa';

        const descriptionContent =
            'Servicio de maquila y corte CNC industrial en Monterrey y Zona Metropolitana. Corte de MDF, melamina y triplay en cama completa para closets, cocinas integrales y mobiliario B2B.';

        let metaDescription = document.querySelector('meta[name="description"]');
        const createdDescription = !metaDescription;
        const prevDescription = metaDescription?.getAttribute('content') || '';

        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.setAttribute('name', 'description');
            document.head.appendChild(metaDescription);
        }
        metaDescription.setAttribute('content', descriptionContent);

        const ogTags = [
            { property: 'og:title', content: 'Maquila CNC B2B en Monterrey | Madera Precisa' },
            { property: 'og:description', content: descriptionContent },
            { property: 'og:type', content: 'website' },
        ];

        const createdOgTags = [];
        const previousOgValues = [];

        ogTags.forEach(({ property, content }) => {
            let tag = document.querySelector(`meta[property="${property}"]`);
            if (!tag) {
                tag = document.createElement('meta');
                tag.setAttribute('property', property);
                document.head.appendChild(tag);
                createdOgTags.push(tag);
            } else {
                previousOgValues.push({ tag, content: tag.getAttribute('content') || '' });
            }
            tag.setAttribute('content', content);
        });

        return () => {
            document.title = prevTitle;
            if (createdDescription && metaDescription) {
                metaDescription.remove();
            } else if (metaDescription) {
                metaDescription.setAttribute('content', prevDescription);
            }
            createdOgTags.forEach((tag) => tag.remove());
            previousOgValues.forEach(({ tag, content }) => tag.setAttribute('content', content));
        };
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handleSelectModality = (modalityName) => {
        setFormData((prev) => ({ ...prev, modalidad: modalityName }));
        scrollToSection('cotizador');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const nombre = formData.nombreTaller.trim() || 'No especificado';
        const comentarios = formData.comentarios.trim() || 'Sin comentarios adicionales';

        const messageLines = [
            'Hola Madera Precisa, quiero cotizar un proyecto de Maquila CNC B2B en Monterrey:',
            '',
            `• Nombre / Taller: ${nombre}`,
            `• Modalidad: ${formData.modalidad}`,
            `• Tipo de proyecto: ${formData.tipoProyecto}`,
            `• ¿Cuenta con archivo DXF?: ${formData.tieneDxf}`,
            `• Comentarios / medidas aproximadas: ${comentarios}`,
        ];

        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            messageLines.join('\n')
        )}`;

        toast.success('Abriendo WhatsApp con tu solicitud de cotización');
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="flex flex-col min-h-screen bg-brand-light text-brand-dark overflow-x-clip">
            {/* A. Hero Section */}
            <section className="relative overflow-hidden bg-stone-200 pt-14 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
                <div className="absolute inset-0 z-0 opacity-35">
                    <img
                        src="/textures/nogal_terracota.jpg"
                        alt="Textura de madera industrial"
                        className="w-full h-full object-cover object-top scale-125"
                    />
                </div>
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-stone-200 via-stone-200/95 to-stone-200/80 md:to-transparent" />

                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-secondary/80 backdrop-blur-sm border border-brand-wood/20 text-brand-wood text-xs sm:text-sm font-semibold tracking-wide mb-6 animate-fade-in-up">
                            <span className="w-2 h-2 rounded-full bg-brand-accent flex-shrink-0" />
                            <span>SOLUCIONES DE MANUFACTURA B2B • MONTERREY Y ZONA METROPOLITANA</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-brand-dark tracking-tight">
                            Maquila CNC Industrial{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-wood">
                                para tu Taller
                            </span>
                        </h1>

                        <p className="text-lg sm:text-xl lg:text-2xl mb-9 text-gray-700 font-light leading-relaxed max-w-2xl">
                            De tu idea, foto o plano a piezas listas para ensamblar — sin invertir en maquinaria propia.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href={HERO_WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-brand-wood text-white rounded-full font-semibold text-base sm:text-lg transition-all hover:bg-brand-accent hover:shadow-lg hover:shadow-brand-wood/25 w-full sm:w-auto text-center"
                            >
                                <FaWhatsapp className="text-xl flex-shrink-0" />
                                <span>Cotizar proyecto por WhatsApp</span>
                            </a>

                            <button
                                type="button"
                                onClick={() => scrollToSection('modalidades')}
                                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/80 backdrop-blur-sm border-2 border-brand-wood text-brand-wood rounded-full font-bold text-base sm:text-lg hover:bg-brand-wood hover:text-white transition-all hover:shadow-lg w-full sm:w-auto"
                            >
                                <span>Ver modalidades de servicio</span>
                                <FaArrowDown className="text-sm" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Technical Specs Bar */}
            <section className="relative z-20 -mt-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-xl border border-brand-border/60 p-5 sm:p-6 lg:p-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                            {QUICK_SPECS.map((spec) => {
                                const Icon = spec.icon;
                                return (
                                    <div
                                        key={spec.title}
                                        className="flex items-start gap-4 p-3 rounded-xl bg-brand-light/70 border border-brand-border/40"
                                    >
                                        <div className="p-3 rounded-xl bg-brand-secondary text-brand-wood flex-shrink-0">
                                            <Icon className="text-xl" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-brand-dark text-sm sm:text-base leading-snug">
                                                {spec.title}
                                            </p>
                                            <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                                                {spec.detail}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* B. ¿Para quién es este servicio? */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl mb-12">
                        <span className="text-brand-accent font-bold tracking-widest uppercase text-xs sm:text-sm mb-2 block">
                            ¿Para quién es este servicio?
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark tracking-tight leading-tight">
                            Nos integramos a tu línea de producción{' '}
                            <span className="text-brand-wood">en Monterrey</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {AUDIENCE_CARDS.map((card) => {
                            const Icon = card.icon;
                            return (
                                <div
                                    key={card.number}
                                    className="bg-white rounded-2xl p-7 shadow-md hover:shadow-xl transition-all duration-300 border border-brand-border/50 group flex flex-col"
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="p-3.5 bg-brand-secondary rounded-xl text-brand-wood group-hover:bg-brand-wood group-hover:text-white transition-colors duration-300">
                                            <Icon className="text-2xl" />
                                        </div>
                                        <span className="text-xs font-bold tracking-widest text-brand-accent bg-brand-accent/10 px-3 py-1 rounded-full">
                                            {card.number}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-brand-dark mb-3 group-hover:text-brand-wood transition-colors">
                                        {card.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                                        {card.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* C. Nuestro Proceso en 5 Pasos */}
            <section className="py-16 sm:py-24 bg-stone-200 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl mb-14">
                        <span className="text-brand-accent font-bold tracking-widest uppercase text-xs sm:text-sm mb-2 block">
                            Nuestro Proceso en 5 Pasos
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark tracking-tight leading-tight">
                            De una foto o boceto por WhatsApp a tus{' '}
                            <span className="text-brand-wood">piezas listas para armar</span>
                        </h2>
                    </div>

                    {/* Desktop Horizontal Timeline (lg+) */}
                    <div className="hidden lg:block relative">
                        <div
                            className="absolute top-8 left-[10%] right-[10%] h-0.5 bg-brand-wood/25"
                            aria-hidden="true"
                        />
                        <div className="grid grid-cols-5 gap-6 relative">
                            {PROCESS_STEPS.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div key={item.step} className="flex flex-col items-center text-center group">
                                        <div className="relative z-10 w-16 h-16 rounded-2xl bg-white border-2 border-brand-wood/25 shadow-md flex items-center justify-center text-brand-wood group-hover:bg-brand-wood group-hover:text-white group-hover:border-brand-wood transition-all duration-300 mb-5">
                                            <Icon className="text-2xl" />
                                            <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-brand-accent text-white text-xs font-bold flex items-center justify-center shadow">
                                                {item.step}
                                            </span>
                                        </div>
                                        <div className="bg-white rounded-2xl p-5 shadow-md border border-brand-border/50 w-full flex-1 flex flex-col">
                                            <h3 className="text-lg font-bold text-brand-dark mb-2">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Mobile / Tablet Vertical Timeline (< lg) */}
                    <div className="lg:hidden relative pl-8 space-y-6 before:content-[''] before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-0.5 before:bg-brand-wood/25">
                        {PROCESS_STEPS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div key={item.step} className="relative">
                                    <div className="absolute -left-8 top-4 w-8 h-8 rounded-full bg-brand-wood text-white text-xs font-bold flex items-center justify-center shadow-md ring-4 ring-stone-200">
                                        {item.step}
                                    </div>
                                    <div className="bg-white rounded-2xl p-5 shadow-md border border-brand-border/50">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="p-2 rounded-lg bg-brand-secondary text-brand-wood">
                                                <Icon className="text-lg" />
                                            </div>
                                            <h3 className="text-lg font-bold text-brand-dark">
                                                {item.title}
                                            </h3>
                                        </div>
                                        <p className="text-sm text-gray-600 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* D. Dos Modalidades de Servicio */}
            <section id="modalidades" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-24">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl mb-12">
                        <span className="text-brand-accent font-bold tracking-widest uppercase text-xs sm:text-sm mb-2 block">
                            Modalidades de Servicio
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark tracking-tight leading-tight">
                            Elige la modalidad que mejor se adapte a{' '}
                            <span className="text-brand-wood">tu flujo de caja</span>
                        </h2>
                        <p className="text-gray-600 mt-4 text-base sm:text-lg">
                            Todos los trabajos se cotizan a la medida por proyecto o por tablero, según complejidad y volumen.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                        {MODALITIES.map((mod) => (
                            <div
                                key={mod.id}
                                className={`relative rounded-2xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                                    mod.recommended
                                        ? 'bg-white border-2 border-brand-wood shadow-2xl'
                                        : 'bg-white border border-brand-border/80 shadow-md hover:shadow-xl'
                                }`}
                            >
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                        <h3 className="text-2xl sm:text-3xl font-bold text-brand-dark">
                                            {mod.name}
                                        </h3>
                                        {mod.recommended && (
                                            <span className="inline-flex items-center gap-1.5 bg-brand-accent text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm">
                                                <FiCheckCircle className="text-sm" />
                                                Recomendado
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-gray-600 text-sm sm:text-base mb-7 leading-relaxed">
                                        {mod.tagline}
                                    </p>

                                    <dl className="divide-y divide-brand-border/50 border-t border-b border-brand-border/50">
                                        {mod.rows.map((row) => (
                                            <div
                                                key={row.label}
                                                className="py-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-6"
                                            >
                                                <dt className="text-sm font-semibold text-brand-dark flex items-start gap-2.5 sm:w-5/12">
                                                    <span className="mt-1 w-5 h-5 rounded-full bg-brand-wood/15 text-brand-wood flex items-center justify-center flex-shrink-0">
                                                        <FaCheck className="text-[10px]" />
                                                    </span>
                                                    <span>{row.label}</span>
                                                </dt>
                                                <dd className="text-sm text-gray-700 pl-7 sm:pl-0 sm:w-7/12 sm:text-right leading-relaxed">
                                                    {row.value}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>

                                <div className="mt-8">
                                    <button
                                        type="button"
                                        onClick={() => handleSelectModality(mod.id)}
                                        className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full font-semibold transition-all ${
                                            mod.recommended
                                                ? 'bg-brand-wood text-white hover:bg-brand-accent shadow-md hover:shadow-lg'
                                                : 'bg-brand-secondary text-brand-dark hover:bg-brand-wood hover:text-white'
                                        }`}
                                    >
                                        <span>Cotizar {mod.name}</span>
                                        <FiArrowRight />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="mt-8 text-xs sm:text-sm text-gray-500 italic text-center max-w-3xl mx-auto">
                        Cobertura actual: Monterrey y Zona Metropolitana. Cambios de diseño posteriores a la aprobación se cotizan por separado.
                    </p>
                </div>
            </section>

            {/* E. Cotizador Rápido / Formulario directo a WhatsApp */}
            <section id="cotizador" className="py-16 sm:py-24 bg-stone-200 px-4 sm:px-6 lg:px-8 scroll-mt-24">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-10">
                        <span className="text-brand-accent font-bold tracking-widest uppercase text-xs sm:text-sm mb-2 block">
                            Cotizador Rápido B2B
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark tracking-tight leading-tight">
                            Pon a prueba nuestra precisión en{' '}
                            <span className="text-brand-wood">tu próximo proyecto</span>
                        </h2>
                        <p className="text-gray-700 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
                            Cotiza un proyecto o prueba con 1 tablero piloto sin compromiso.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-xl border border-brand-border/60 p-6 sm:p-10">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Nombre / Taller */}
                            <div>
                                <label
                                    htmlFor="nombreTaller"
                                    className="block text-sm font-semibold text-brand-dark mb-2"
                                >
                                    Nombre / Taller
                                </label>
                                <input
                                    id="nombreTaller"
                                    type="text"
                                    required
                                    value={formData.nombreTaller}
                                    onChange={(e) =>
                                        setFormData({ ...formData, nombreTaller: e.target.value })
                                    }
                                    placeholder="Ej. Carpintería del Norte / Ing. Roberto Garza"
                                    className="w-full px-4 py-3.5 bg-brand-light border border-brand-border rounded-xl text-brand-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent transition-all"
                                />
                            </div>

                            {/* Modalidad */}
                            <div>
                                <span className="block text-sm font-semibold text-brand-dark mb-2">
                                    Modalidad
                                </span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {['Servicio Integral', 'Solo Maquila CNC'].map((option) => {
                                        const isSelected = formData.modalidad === option;
                                        return (
                                            <button
                                                key={option}
                                                type="button"
                                                onClick={() =>
                                                    setFormData({ ...formData, modalidad: option })
                                                }
                                                className={`px-4 py-3.5 rounded-xl border text-sm sm:text-base font-semibold transition-all text-left flex items-center justify-between ${
                                                    isSelected
                                                        ? 'bg-brand-wood text-white border-brand-wood shadow-md'
                                                        : 'bg-brand-light text-brand-dark border-brand-border hover:border-brand-wood/60'
                                                }`}
                                            >
                                                <span>{option}</span>
                                                {option === 'Servicio Integral' && (
                                                    <span
                                                        className={`text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-bold ${
                                                            isSelected
                                                                ? 'bg-brand-accent text-white'
                                                                : 'bg-brand-accent/15 text-brand-accent'
                                                        }`}
                                                    >
                                                        Recomendado
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Tipo de proyecto & DXF */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label
                                        htmlFor="tipoProyecto"
                                        className="block text-sm font-semibold text-brand-dark mb-2"
                                    >
                                        Tipo de proyecto
                                    </label>
                                    <select
                                        id="tipoProyecto"
                                        value={formData.tipoProyecto}
                                        onChange={(e) =>
                                            setFormData({ ...formData, tipoProyecto: e.target.value })
                                        }
                                        className="w-full px-4 py-3.5 bg-brand-light border border-brand-border rounded-xl text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent transition-all"
                                    >
                                        {PROJECT_TYPES.map((type) => (
                                            <option key={type} value={type}>
                                                {type}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label
                                        htmlFor="tieneDxf"
                                        className="block text-sm font-semibold text-brand-dark mb-2"
                                    >
                                        ¿Ya cuentas con archivo DXF?
                                    </label>
                                    <select
                                        id="tieneDxf"
                                        value={formData.tieneDxf}
                                        onChange={(e) =>
                                            setFormData({ ...formData, tieneDxf: e.target.value })
                                        }
                                        className="w-full px-4 py-3.5 bg-brand-light border border-brand-border rounded-xl text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent transition-all"
                                    >
                                        {DXF_OPTIONS.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Comentarios */}
                            <div>
                                <label
                                    htmlFor="comentarios"
                                    className="block text-sm font-semibold text-brand-dark mb-2"
                                >
                                    Comentarios o medidas aproximadas
                                </label>
                                <textarea
                                    id="comentarios"
                                    rows={4}
                                    value={formData.comentarios}
                                    onChange={(e) =>
                                        setFormData({ ...formData, comentarios: e.target.value })
                                    }
                                    placeholder="Cuéntanos material, espesor, cantidad aproximada de tableros o fecha objetivo de entrega..."
                                    className="w-full px-4 py-3.5 bg-brand-light border border-brand-border rounded-xl text-brand-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent transition-all resize-y"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-brand-wood hover:bg-brand-accent text-white rounded-full font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all"
                            >
                                <FaWhatsapp className="text-xl flex-shrink-0" />
                                <span>Enviar solicitud por WhatsApp</span>
                                <FaPaperPlane className="text-sm" />
                            </button>
                        </form>

                        {/* Contact & Workshop Location Footer inside CTA Card */}
                        <div className="mt-8 pt-6 border-t border-brand-border/60 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-gray-700 text-center sm:text-left">
                            <a
                                href="mailto:contacto@madera-precisa.com"
                                className="inline-flex items-center gap-2 hover:text-brand-accent transition-colors font-medium"
                            >
                                <FiMail className="text-brand-accent text-base flex-shrink-0" />
                                <span>contacto@madera-precisa.com</span>
                            </a>
                            <span className="hidden sm:inline text-brand-border" aria-hidden="true">
                                |
                            </span>
                            <a
                                href="https://maps.google.com/?q=Castilla+6281+Villa+Alegre+Monterrey"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 hover:text-brand-accent transition-colors"
                            >
                                <FiMapPin className="text-brand-accent text-base flex-shrink-0" />
                                <span>Castilla #6281 esq. Villa Alegre, Col. Villa Alegre, Monterrey, N.L.</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
