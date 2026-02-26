export const config = {
    companyName: "Agroleste",
    location: "Av. João XXIII, 2000 - Noivos, Teresina - PI",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Av.+João+XXIII,+2000+-+Noivos,+Teresina+-+PI",
    instagram: "https://instagram.com/petagroleste",
    rating: 4.5,
    reviewCount: 938,
    contacts: {
        clinic: {
            phone: "(86) 9489-2831",
            raw: "5586994892831",
            label: "Clínica Veterinária"
        },
        grooming: {
            phone: "(86) 98817-7570",
            raw: "55869988177570",
            label: "Banho e Tosa"
        },
        delivery: {
            phone: "(86) 3233-2250",
            raw: "558632332250",
            label: "Delivery / Pet Shop"
        }
    }
};

export const services = [
    {
        id: 'clinic',
        title: "Clínica Veterinária 24h",
        description: "Equipe médica especializada pronta para atender seu pet com todo carinho e tecnologia.",
        icon: "stethoscope",
        phone: config.contacts.clinic.phone,
        link: `https://wa.me/${config.contacts.clinic.raw}`,
        color: "bg-blue-50 text-blue-600"
    },
    {
        id: 'grooming',
        title: "Banho & Tosa",
        description: "Estética animal com produtos premium e profissionais que amam o que fazem.",
        icon: "scissors",
        phone: config.contacts.grooming.phone,
        link: `https://wa.me/${config.contacts.grooming.raw}`,
        color: "bg-pink-50 text-pink-600"
    },
    {
        id: 'shop',
        title: "Delivery & Pet Shop",
        description: "Rações, medicamentos e acessórios entregues no conforto da sua casa.",
        icon: "shopping-bag",
        phone: config.contacts.delivery.phone,
        link: `https://wa.me/${config.contacts.delivery.raw}`,
        color: "bg-orange-50 text-orange-600"
    }
];

export const features = [
    {
        title: "Liderança Feminina",
        desc: "Orgulho de ser uma empresa fundada e gerida por empreendedoras.",
        icon: "heart-handshake"
    },
    {
        title: "Entrega em Casa",
        desc: "Receba tudo que seu pet precisa sem sair de casa com rapidez.",
        icon: "truck"
    },
    {
        title: "Equipe Especializada",
        desc: "Profissionais em constante atualização para o melhor cuidado.",
        icon: "graduation-cap"
    }
];

export const reviews = [
    {
        name: "Maria Silva",
        text: "O atendimento da Dra. Ana foi excepcional! Salvou a vida do meu gatinho. Recomendo demais a Agroleste.",
        rating: 5
    },
    {
        name: "João Pereira",
        text: "Melhor banho e tosa de Teresina. Meu cachorro volta cheiroso e super tranquilo. Profissionais muito carinhosos.",
        rating: 5
    },
    {
        name: "Fernanda Costa",
        text: "A entrega é super rápida e o preço das rações é justo. Sempre compro com eles pelo WhatsApp.",
        rating: 4
    },
    {
        name: "Lucas Oliveira",
        text: "Clínica muito bem equipada e ambiente limpo. Fomos atendidos de madrugada e foi tudo perfeito.",
        rating: 5
    }
];
