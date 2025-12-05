import type { Center, Professional, Post, EmergencyResource } from '../types';

export const MOCK_CENTERS: Center[] = [
    // --- ELITE CENTERS (3) ---
    {
        id: 'e1',
        name: 'Clínica Renacer Lujo',
        description: 'Experimenta la recuperación en un entorno de serenidad y exclusividad. Nuestras instalaciones de 5 estrellas en las montañas de CDMX ofrecen privacidad absoluta, chef privado, y un equipo multidisciplinario de clase mundial. Contamos con alberca, gimnasio, spa y equinoterapia.',
        address: 'Camino a Santa Fe 500',
        city: 'Ciudad de México',
        state: 'CDMX',
        phone: '5512345678',
        whatsapp: '5512345678',
        website_url: 'https://renacerlujo.com',
        video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Placeholder
        subscription_tier: 'elite',
        verification_status: true,
        images: [
            'https://images.unsplash.com/photo-1600596542815-6ad4c727dd2d?auto=format&fit=crop&q=80&w=800', // Luxury interior
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800', // Pool
            'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800', // Medical team
            'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800'  // Spa
        ],
        staff: [
            { name: 'Dr. Roberto Silva', role: 'Director Médico', photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200' },
            { name: 'Lic. Ana Guerra', role: 'Psicóloga Clínica', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200' },
            { name: 'Coach Mike', role: 'Entrenador Físico', photo: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=200' }
        ],
        rating: 4.9,
        attributes: {
            center_id: 'e1',
            accepts_men: true,
            accepts_women: true,
            accepts_non_binary: true,
            serves_minors: false,
            serves_adults: true,
            is_lgbtq_friendly: true,
            disorders_treated: ['alcohol', 'drugs', 'mental'],
            model_type: 'residential'
        }
    },
    {
        id: 'e2',
        name: 'Oceánica Premium Monterrey',
        description: 'Líderes en tratamiento de adicciones en el norte del país. Enfoque Minnesota adaptado a la cultura mexicana. Instalaciones modernas y seguras.',
        address: 'Av. Valle Oriente 200',
        city: 'Monterrey',
        state: 'Nuevo León',
        phone: '8181234567',
        whatsapp: '8181234567',
        website_url: 'https://oceanicapremium.mx',
        subscription_tier: 'elite',
        verification_status: true,
        images: [
            'https://images.unsplash.com/photo-1512918760532-3ed64bc8066e?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1504812758511-4672126ee553?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&q=80&w=800'
        ],
        staff: [
            { name: 'Dra. Carla Méndez', role: 'Psiquiatra', photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200' },
            { name: 'Lic. Jorge Paz', role: 'Consejero', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200' }
        ],
        rating: 4.8,
        attributes: {
            center_id: 'e2',
            accepts_men: true,
            accepts_women: true,
            accepts_non_binary: false,
            serves_minors: true,
            serves_adults: true,
            is_lgbtq_friendly: false,
            disorders_treated: ['alcohol', 'drugs', 'eating'],
            model_type: 'residential'
        }
    },
    {
        id: 'e3',
        name: 'Sanctuary Wellness Tulum',
        description: 'Recuperación holística en el paraíso. Yoga, meditación y terapia cognitivo-conductual frente al mar.',
        address: 'Carretera Tulum-Boca Paila Km 5',
        city: 'Tulum',
        state: 'Quintana Roo',
        phone: '9981234567',
        whatsapp: '9981234567',
        website_url: 'https://sanctuarytulum.com',
        subscription_tier: 'elite',
        verification_status: true,
        images: [
            'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800'
        ],
        staff: [
            { name: 'Guru Ram', role: 'Instructor de Yoga', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' }
        ],
        rating: 5.0,
        attributes: {
            center_id: 'e3',
            accepts_men: true,
            accepts_women: true,
            accepts_non_binary: true,
            serves_minors: false,
            serves_adults: true,
            is_lgbtq_friendly: true,
            disorders_treated: ['mental', 'meds', 'alcohol'],
            model_type: 'residential'
        }
    },

    // --- PRO CENTERS (4) ---
    {
        id: 'p1',
        name: 'Comunidad Terapéutica San José',
        description: 'Centro profesional con más de 10 años de experiencia. Ofrecemos un programa estructurado de 12 pasos y terapia grupal.',
        address: 'Calle Reforma 100',
        city: 'Guadalajara',
        state: 'Jalisco',
        phone: '3331234567',
        whatsapp: '3331234567',
        website_url: 'https://sanjose.mx',
        subscription_tier: 'pro',
        verification_status: true,
        images: [
            'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
        ],
        rating: 4.5,
        attributes: {
            center_id: 'p1',
            accepts_men: true,
            accepts_women: false,
            accepts_non_binary: false,
            serves_minors: false,
            serves_adults: true,
            is_lgbtq_friendly: false,
            disorders_treated: ['alcohol', 'drugs'],
            model_type: 'residential'
        }
    },
    {
        id: 'p2',
        name: 'Dr. Psiquiatra Méndez',
        description: 'Clínica ambulatoria especializada en patología dual y manejo de medicamentos.',
        address: 'Av. Juárez 45',
        city: 'Puebla',
        state: 'Puebla',
        phone: '2221234567',
        whatsapp: '2221234567',
        subscription_tier: 'pro',
        verification_status: true,
        images: [
            'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'
        ],
        rating: 4.6,
        attributes: {
            center_id: 'p2',
            accepts_men: true,
            accepts_women: true,
            accepts_non_binary: false,
            serves_minors: true,
            serves_adults: true,
            is_lgbtq_friendly: false,
            disorders_treated: ['mental', 'meds'],
            model_type: 'ambulatory'
        }
    },
    {
        id: 'p3',
        name: 'Clínica Nueva Vida',
        description: 'Atención integral para mujeres. Ambiente seguro y confidencial.',
        address: 'Lomas de Chapultepec',
        city: 'Ciudad de México',
        state: 'CDMX',
        phone: '5551234567',
        whatsapp: '5551234567',
        subscription_tier: 'pro',
        verification_status: true,
        images: [
            'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800'
        ],
        rating: 4.7,
        attributes: {
            center_id: 'p3',
            accepts_men: false,
            accepts_women: true,
            accepts_non_binary: false,
            serves_minors: true,
            serves_adults: true,
            is_lgbtq_friendly: false,
            disorders_treated: ['eating', 'alcohol'],
            model_type: 'residential'
        }
    },
    {
        id: 'p4',
        name: 'Centro de Desintoxicación Norte',
        description: 'Especialistas en la fase aguda de desintoxicación con supervisión médica 24/7.',
        address: 'Colonia Roma',
        city: 'Monterrey',
        state: 'Nuevo León',
        phone: '8119876543',
        whatsapp: '8119876543',
        subscription_tier: 'pro',
        verification_status: true,
        images: [
            'https://images.unsplash.com/photo-1516549655169-df83a092fc43?auto=format&fit=crop&q=80&w=800'
        ],
        rating: 4.4,
        attributes: {
            center_id: 'p4',
            accepts_men: true,
            accepts_women: true,
            accepts_non_binary: false,
            serves_minors: false,
            serves_adults: true,
            is_lgbtq_friendly: false,
            disorders_treated: ['drugs', 'alcohol'],
            model_type: 'detox'
        }
    },

    // --- FREE CENTERS (5) ---
    {
        id: 'f1',
        name: 'Grupo 24 Horas Centro',
        description: 'Grupo de ayuda mutua tradicional. Sesiones diarias.',
        address: 'Calle 5 de Mayo 12',
        city: 'Ciudad de México',
        state: 'CDMX',
        phone: '5555555555',
        subscription_tier: 'free',
        verification_status: false,
        images: [
            'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&q=80&w=800' // Generic chair circle
        ],
        rating: 3.5,
        attributes: {
            center_id: 'f1',
            accepts_men: true,
            accepts_women: false,
            accepts_non_binary: false,
            serves_minors: false,
            serves_adults: true,
            is_lgbtq_friendly: false,
            disorders_treated: ['alcohol'],
            model_type: 'ambulatory'
        }
    },
    {
        id: 'f2',
        name: 'Anexo Voluntad',
        description: 'Centro de rehabilitación básico. Internamiento voluntario.',
        address: 'Calle 10 Oriente',
        city: 'Puebla',
        state: 'Puebla',
        phone: '2225555555',
        subscription_tier: 'free',
        verification_status: false,
        images: [],
        rating: 2.8,
        attributes: {
            center_id: 'f2',
            accepts_men: true,
            accepts_women: false,
            accepts_non_binary: false,
            serves_minors: true,
            serves_adults: true,
            is_lgbtq_friendly: false,
            disorders_treated: ['drugs', 'alcohol'],
            model_type: 'residential'
        }
    },
    {
        id: 'f3',
        name: 'Grupo Al-Anon Esperanza',
        description: 'Apoyo para familiares y amigos de alcohólicos.',
        address: 'Av. Vallarta 500',
        city: 'Guadalajara',
        state: 'Jalisco',
        phone: '3335555555',
        subscription_tier: 'free',
        verification_status: true,
        images: [],
        rating: 4.0,
        attributes: {
            center_id: 'f3',
            accepts_men: true,
            accepts_women: true,
            accepts_non_binary: true,
            serves_minors: true,
            serves_adults: true,
            is_lgbtq_friendly: true,
            disorders_treated: ['alcohol'], // Family support usually categorized here
            model_type: 'ambulatory'
        }
    },
    {
        id: 'f4',
        name: 'Centro de Integración Juvenil (CIJ)',
        description: 'Institución gubernamental dedicada a la prevención y tratamiento.',
        address: 'Calle Gobierno 1',
        city: 'Monterrey',
        state: 'Nuevo León',
        phone: '8185555555',
        subscription_tier: 'free',
        verification_status: true,
        images: [
            'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800'
        ],
        rating: 3.9,
        attributes: {
            center_id: 'f4',
            accepts_men: true,
            accepts_women: true,
            accepts_non_binary: true,
            serves_minors: true,
            serves_adults: true,
            is_lgbtq_friendly: true,
            disorders_treated: ['drugs', 'alcohol', 'behavioral'],
            model_type: 'ambulatory'
        }
    },
    {
        id: 'f5',
        name: 'Grupo NA "Solo por Hoy"',
        description: 'Narcóticos Anónimos. Reuniones abiertas.',
        address: 'Calle Independencia 20',
        city: 'Querétaro',
        state: 'Querétaro',
        phone: '4425555555',
        subscription_tier: 'free',
        verification_status: false,
        images: [],
        rating: 3.7,
        attributes: {
            center_id: 'f5',
            accepts_men: true,
            accepts_women: true,
            accepts_non_binary: false,
            serves_minors: false,
            serves_adults: true,
            is_lgbtq_friendly: false,
            disorders_treated: ['drugs'],
            model_type: 'ambulatory'
        }
    }
];

export const MOCK_PROFESSIONALS: Professional[] = [
    {
        id: 'p1',
        name: 'Dr. Alejandro Ruiz',
        specialty: 'Psiquiatra especialista en Adicciones',
        price: 1200,
        price_range: '$1,200 MXN',
        next_available_slot: 'Mañana, 10:00 AM',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200',
        rating: 4.9,
        disorders_treated: ['alcohol', 'drugs', 'mental']
    },
    {
        id: 'p2',
        name: 'Lic. Mariana Torres',
        specialty: 'Psicóloga Clínica',
        price: 600,
        price_range: '$600 MXN',
        next_available_slot: 'Hoy, 4:30 PM',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
        rating: 4.8,
        disorders_treated: ['behavioral', 'mental', 'eating']
    },
    {
        id: 'p3',
        name: 'Dra. Elena Vazquez',
        specialty: 'Psicoterapeuta Familiar',
        price: 800,
        price_range: '$800 MXN',
        next_available_slot: 'Jueves, 11:00 AM',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200',
        rating: 4.7,
        disorders_treated: ['alcohol', 'behavioral']
    },
    {
        id: 'p4',
        name: 'Lic. Carlos Mendez',
        specialty: 'Consejero en Adicciones',
        price: 500,
        price_range: '$500 MXN',
        next_available_slot: 'Hoy, 6:00 PM',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
        rating: 4.6,
        disorders_treated: ['drugs', 'alcohol']
    },
    {
        id: 'p5',
        name: 'Dr. Roberto Sanchez',
        specialty: 'Psiquiatra General',
        price: 1500,
        price_range: '$1,500 MXN',
        next_available_slot: 'Lunes, 9:00 AM',
        image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
        rating: 5.0,
        disorders_treated: ['mental', 'meds', 'alcohol']
    }
];

export const MOCK_POSTS: Post[] = [
    {
        id: 'post1',
        author_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
        author_name: 'Anónimo_23',
        title: 'Mi primer día sobrio',
        content: 'Hoy decidí que ya no puedo más. Fui a mi primera junta y tengo miedo pero esperanza.',
        category: 'Solo por hoy',
        likes: 24,
        comments_count: 5,
        created_at: 'Hace 2 horas'
    },
    {
        id: 'post2',
        author_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sara',
        author_name: 'Familiar_Preocupado',
        title: '¿Cómo ayudar sin controlar?',
        content: 'Mi esposo recayó y no sé si debo intervenir o dejar que toque fondo. Ayuda.',
        category: 'Familiares',
        likes: 15,
        comments_count: 12,
        created_at: 'Hace 5 horas'
    }
];

export const MOCK_EMERGENCY_RESOURCES: EmergencyResource[] = [
    {
        id: 'e1',
        name: 'Grupo AA "Volver a Vivir"',
        type: 'AA',
        address: 'Calle 5 de Mayo #23, Centro',
        lat: 19.4326,
        lng: -99.1332,
        phone: '5512345678'
    },
    {
        id: 'e2',
        name: 'Hospital Psiquiátrico Fray Bernardino',
        type: 'Hospital',
        address: 'Av. San Buenaventura, Tlalpan',
        lat: 19.2894,
        lng: -99.1614,
        phone: '5554874260'
    }
];
