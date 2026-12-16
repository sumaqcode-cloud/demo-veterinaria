window.siteConfig = {
    businessName: 'VETERINARIA HUELLITAS',
    tagline: 'Amor y salud para tu mejor amigo.',

    phone: '+51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',

    email: 'citas@huellitasvet.pe',
    address: 'Av. Ejército 505, Arequipa',
    city: 'Arequipa, Perú',

    mapEmbedUrl: 'https://maps.google.com/maps?q=Av.%20Ej%C3%A9rcito%20505%2C%20Arequipa%2C%20Per%C3%BA&t=&z=16&ie=UTF8&iwloc=&output=embed',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Av.+Ej%C3%A9rcito+505%2C+Arequipa%2C+Per%C3%BA',

    schedule: [
        ['Lunes - Sábados', '9:00 a.m. - 5:00 p.m.'],
        ['Emergencias', '24 horas']
    ],

    scheduleSummary: 'Lun - Sáb: 9 AM - 5 PM',

    // Horario en formato 24h para calcular "Abierto / Cerrado ahora".
    // 0 = domingo, 1 = lunes, ... 6 = sábado. null = cerrado.
    openingHours: {
        timezone: 'America/Lima',
        days: {
            0: null,
            1: ['09:00', '17:00'],
            2: ['09:00', '17:00'],
            3: ['09:00', '17:00'],
            4: ['09:00', '17:00'],
            5: ['09:00', '17:00'],
            6: ['09:00', '17:00']
        }
    },

    // URLs base de cada plataforma. Cuando exista una cuenta real,
    // reemplaza cada valor por la URL exacta del perfil (nada más que cambiar).
    social: {
        facebook: 'https://www.facebook.com',
        youtube: 'https://www.youtube.com',
        instagram: 'https://www.instagram.com',
        tiktok: 'https://www.tiktok.com'
    },

    aboutText: 'En Clínica Veterinaria Huellitas tratamos a cada mascota como si fuera parte de nuestra propia familia. Contamos con médicos veterinarios calificados, equipos modernos y un área de emergencia lista para cuidar de su bienestar.',

    footerText: 'Profesionales apasionados por el cuidado y la salud animal.',

    categories: [
        { id: 'consultas', name: 'Consultas & Diagnóstico', image: 'assets/images/categorias/consultas.jpg' },
        { id: 'vacunas', name: 'Vacunas & Desparasitación', image: 'assets/images/categorias/vacunas.webp' },
        { id: 'estetica', name: 'Baño & Peluquería', image: 'assets/images/categorias/estetica.jpg' },
        { id: 'farmacia', name: 'Farmacia & Alimentos', image: 'assets/images/categorias/farmacia.jpg' }
    ],

    products: [
        {
            name: 'Consulta Médica General',
            category: 'consultas',
            description: 'Evaluación física completa, control de peso y diagnóstico preventivo.',
            price: '45.00',
            image: 'assets/images/categorias/consultas.jpg',
            featured: true
        },
        {
            name: 'Vacuna Séxtuple / Felina',
            category: 'vacunas',
            description: 'Inmunización esencial contra enfermedades virales comunes.',
            price: '65.00',
            image: 'assets/images/categorias/vacunas.webp',
            featured: true
        },
        {
            name: 'Baño Médico y Estético',
            category: 'estetica',
            description: 'Incluye corte de uñas, limpieza de oídos, baño antipulgas y secado.',
            price: '50.00',
            image: 'assets/images/productos/bano.jpg',
            featured: true
        },
        {
            name: 'Desparasitación Interna/Externa',
            category: 'vacunas',
            description: 'Aplicación de pipeta o pastilla según el peso de la mascota.',
            price: '35.00',
            image: 'assets/images/categorias/farmacia.jpg',
            featured: false
        },
        {
            name: 'Ecografía Veterinaria',
            category: 'consultas',
            description: 'Estudio por imágenes para diagnóstico preciso de órganos internos.',
            price: '90.00',
            image: 'assets/images/productos/ecografia.jpg',
            featured: false
        },
        {
            name: 'Alimento Premium (Corte x Kilo)',
            category: 'farmacia',
            description: 'Variedad de alimentos secos balanceados para perros y gatos.',
            price: '25.00',
            image: 'assets/images/productos/alimento.jpg',
            featured: false
        }
    ],

    promotions: [
        {
            title: 'Campaña de Vacunación y Control',
            description: 'Consulta general + Desparasitación con 20% de descuento.',
            image: 'assets/images/gallery/promo.jpg',
            validUntil: 'Válido todo este mes'
        }
    ],

    messages: {
        general: 'Hola, deseo información general.',
        order: 'Hola, deseo agendar una cita veterinaria.',
        product: 'Hola, deseo consultar por el servicio: '
    }
};