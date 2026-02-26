import { config, services, features, reviews } from './data.js';

export const Hero = () => {
    return `
        <section id="hero" class="relative overflow-hidden min-h-[90vh] flex items-center bg-gradient-to-br from-ice to-white">
            <div class="blob-bg bg-primary/20 w-[500px] h-[500px] rounded-full -top-20 -right-20"></div>
            <div class="blob-bg bg-secondary/10 w-[300px] h-[300px] rounded-full bottom-0 left-0 animation-delay-2000"></div>
            
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <div class="space-y-8 z-10 hero-text opacity-0 translate-y-10">
                        <div class="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100">
                            <i data-lucide="star" class="w-4 h-4 text-yellow-400 fill-current"></i>
                            <span class="text-sm font-semibold text-slate-600">4.5/5.0 em +900 avaliações</span>
                        </div>
                        
                        <h1 class="font-display text-4xl md:text-6xl font-extrabold text-slate-800 leading-tight">
                            O Cuidado Completo que seu Pet Merece em <span class="text-primary">Teresina</span>
                        </h1>
                        
                        <p class="text-lg md:text-xl text-slate-500 leading-relaxed max-w-lg">
                            Clínica 24h, Banho & Tosa e Pet Shop. Somos uma equipe apaixonada pronta para acolher seu melhor amigo com carinho e excelência.
                        </p>
                        
                        <div class="flex flex-col sm:flex-row gap-4">
                            <a href="#services" class="bg-secondary hover:bg-secondaryHover text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-secondary/25 transition-all hover:scale-105 flex justify-center items-center gap-2">
                                Marcar Consulta
                                <i data-lucide="calendar-check" class="w-5 h-5"></i>
                            </a>
                            <a href="${config.googleMapsLink}" target="_blank" class="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg shadow-sm transition-all hover:border-primary/30 flex justify-center items-center gap-2">
                                <i data-lucide="map-pin" class="w-5 h-5 text-primary"></i>
                                Como Chegar
                            </a>
                        </div>

                        <div class="flex items-center gap-4 pt-4">
                            <div class="flex -space-x-3">
                                <img src="https://images.unsplash.com/photo-1517423568366-eb980dd2d415?w=100&h=100&fit=crop&crop=faces" class="w-10 h-10 rounded-full border-2 border-white" alt="Avatar">
                                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces" class="w-10 h-10 rounded-full border-2 border-white" alt="Avatar">
                                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=faces" class="w-10 h-10 rounded-full border-2 border-white" alt="Avatar">
                            </div>
                            <span class="text-sm text-slate-500 font-medium">Junte-se a +3000 clientes felizes</span>
                        </div>
                    </div>
                    
                    <div class="relative z-10 hero-image opacity-0 translate-x-10">
                        <div class="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                            <img src="https://plus.unsplash.com/premium_photo-1661951641996-3685492b78ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z29sZGVuJTIwcmV0cmlldmVyfGVufDB8fDB8fHww" 
                                 alt="Dog fofo" 
                                 class="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700">
                            
                            <!-- Floating Card Badge -->
                            <div class="absolute bottom-6 left-6 bg-white/95 backdrop-blur rounded-xl p-4 shadow-lg border-l-4 border-primary max-w-xs animate-bounce" style="animation-duration: 3s;">
                                <div class="flex items-start gap-3">
                                    <div class="bg-green-100 p-2 rounded-full text-green-600">
                                        <i data-lucide="shield-check" class="w-5 h-5"></i>
                                    </div>
                                    <div>
                                        <p class="font-bold text-slate-800 text-sm">Empresa de Empreendedoras</p>
                                        <p class="text-xs text-slate-500 mt-1">Liderança feminina e acolhedora.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
};

export const Services = () => {
    const cardsHtml = services.map(service => `
        <div class="service-card group bg-white rounded-2xl p-8 border border-slate-100 relative overflow-hidden">
            <div class="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-150 duration-500">
                <i data-lucide="${service.icon}" class="w-32 h-32 text-slate-900"></i>
            </div>
            
            <div class="w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6">
                <i data-lucide="${service.icon}" class="w-7 h-7"></i>
            </div>
            
            <h3 class="font-display font-bold text-2xl text-slate-800 mb-3">${service.title}</h3>
            <p class="text-slate-500 mb-8 leading-relaxed">${service.description}</p>
            
            <a href="${service.link}" target="_blank" class="inline-flex items-center gap-2 text-primary font-bold hover:text-primaryDark transition-colors group-hover:translate-x-2 duration-300">
                Chamar no WhatsApp
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
            
            <div class="mt-6 pt-6 border-t border-slate-50">
                <p class="text-sm text-slate-400 font-mono flex items-center gap-2">
                    <i data-lucide="phone-call" class="w-3 h-3"></i>
                    ${service.phone}
                </p>
            </div>
        </div>
    `).join('');

    return `
        <section id="services" class="py-24 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center max-w-3xl mx-auto mb-16">
                    <span class="text-primary font-bold tracking-wider uppercase text-sm">Nossos Serviços</span>
                    <h2 class="font-display font-bold text-3xl md:text-4xl text-slate-800 mt-2 mb-4">Tudo o que seu pet precisa em um só lugar</h2>
                    <p class="text-slate-500 text-lg">Seja para uma emergência médica, um banho relaxante ou para repor a ração, estamos prontos para atender.</p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8">
                    ${cardsHtml}
                </div>
            </div>
        </section>
    `;
};

export const AboutFeatures = () => {
    const featureItems = features.map(item => `
        <div class="flex items-start gap-4 p-4 rounded-xl hover:bg-white hover:shadow-sm transition-all">
            <div class="bg-white p-3 rounded-lg shadow-sm text-primary">
                <i data-lucide="${item.icon}" class="w-6 h-6"></i>
            </div>
            <div>
                <h4 class="font-bold text-slate-800 text-lg mb-1">${item.title}</h4>
                <p class="text-slate-500 text-sm leading-relaxed">${item.desc}</p>
            </div>
        </div>
    `).join('');

    return `
        <section id="about" class="py-24 bg-ice overflow-hidden">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid md:grid-cols-2 gap-16 items-center">
                    <div class="order-2 md:order-1">
                        <div class="relative">
                            <div class="absolute inset-0 bg-primary/10 transform rotate-3 rounded-3xl"></div>
                            <img src="https://images.unsplash.com/photo-1599443015574-be5fe8a05783?q=80&w=1000&auto=format&fit=crop" 
                                 alt="Equipe Agroleste" 
                                 class="relative rounded-3xl shadow-xl w-full h-[500px] object-cover filter brightness-95 hover:brightness-100 transition-all">
                        </div>
                    </div>
                    
                    <div class="order-1 md:order-2 space-y-8">
                        <div>
                            <span class="text-secondary font-bold tracking-wider uppercase text-sm">Quem Somos</span>
                            <h2 class="font-display font-bold text-3xl md:text-4xl text-slate-800 mt-2">Por que escolher a Agroleste?</h2>
                            <p class="text-slate-500 mt-4 text-lg">
                                Mais do que uma clínica, somos uma família dedicada ao bem-estar animal. 
                                Nossa história é construída com amor, dedicação e liderança feminina forte em Teresina.
                            </p>
                        </div>
                        
                        <div class="space-y-2">
                            ${featureItems}
                        </div>

                        <div class="pt-4">
                            <a href="https://instagram.com/petagroleste" target="_blank" class="inline-flex items-center gap-2 text-slate-600 font-semibold hover:text-primary transition-colors">
                                <i data-lucide="instagram" class="w-5 h-5"></i>
                                Siga nosso dia a dia no Instagram
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
};

export const SocialProof = () => {
    const stars = (count) => {
        return Array(5).fill(0).map((_, i) => 
            `<i data-lucide="star" class="w-4 h-4 ${i < count ? 'text-yellow-400 fill-current' : 'text-slate-200'}"></i>`
        ).join('');
    };

    const reviewCards = reviews.map(review => `
        <div class="carousel-item flex-none w-80 md:w-96 bg-ice rounded-2xl p-6 mr-6 snap-center border border-slate-100">
            <div class="flex gap-1 mb-4">
                ${stars(review.rating)}
            </div>
            <p class="text-slate-600 italic mb-6 line-clamp-4">"${review.text}"</p>
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                    ${review.name.charAt(0)}
                </div>
                <div>
                    <p class="font-bold text-slate-800 text-sm">${review.name}</p>
                    <p class="text-xs text-slate-400">Cliente Verificado</p>
                </div>
            </div>
        </div>
    `).join('');

    return `
        <section id="reviews" class="py-24 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-12">
                    <h2 class="font-display font-bold text-3xl md:text-4xl text-slate-800">O que dizem nossos clientes</h2>
                    <p class="text-slate-500 mt-2">Veja porque somos avaliados com 4.5 estrelas no Google</p>
                </div>
                
                <div class="flex overflow-x-auto pb-8 pt-4 px-4 -mx-4 carousel-snap scrollbar-hide">
                    ${reviewCards}
                </div>
            </div>
        </section>
    `;
};

export const Location = () => {
    return `
        <section id="contact" class="py-24 bg-slate-900 text-white relative overflow-hidden">
            <div class="absolute inset-0 bg-primary/5 pattern-grid-lg opacity-10"></div>
            
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="grid md:grid-cols-2 gap-12 rounded-3xl overflow-hidden bg-slate-800/50 backdrop-blur-sm border border-slate-700">
                    <div class="p-8 md:p-12 space-y-8">
                        <div>
                            <h2 class="font-display font-bold text-3xl text-white mb-2">Visite nossa unidade</h2>
                            <p class="text-slate-400">Fácil acesso na Av. João XXIII. Estacionamento próprio.</p>
                        </div>
                        
                        <div class="space-y-6">
                            <div class="flex items-start gap-4">
                                <div class="bg-slate-700 p-3 rounded-lg text-primary">
                                    <i data-lucide="map-pin" class="w-6 h-6"></i>
                                </div>
                                <div>
                                    <p class="font-bold text-white">Endereço</p>
                                    <p class="text-slate-400">${config.location}</p>
                                </div>
                            </div>
                            
                            <div class="flex items-start gap-4">
                                <div class="bg-slate-700 p-3 rounded-lg text-primary">
                                    <i data-lucide="clock" class="w-6 h-6"></i>
                                </div>
                                <div>
                                    <p class="font-bold text-white">Horário de Funcionamento</p>
                                    <p class="text-slate-400">Seg - Sex: 08:00 - 18:00</p>
                                    <p class="text-slate-400">Sáb: 08:00 - 13:00</p>
                                    <p class="text-primary text-sm mt-1 font-semibold">Plantão Veterinário 24h (Ligação)</p>
                                </div>
                            </div>
                        </div>

                        <a href="${config.googleMapsLink}" target="_blank" class="inline-block w-full text-center bg-primary hover:bg-primaryDark text-white py-4 rounded-xl font-bold transition-colors">
                            Abrir no Google Maps
                        </a>
                    </div>
                    
                    <div class="h-[400px] md:h-auto bg-slate-700 relative group">
                        <!-- Static map image placeholder for design -->
                        <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" 
                             class="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" alt="Mapa">
                        
                        <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                             <div class="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center">
                                <i data-lucide="map" class="w-8 h-8 text-white mx-auto mb-2"></i>
                                <span class="text-white font-bold">Ver Localização Real</span>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
};

export const Footer = () => {
    return `
        <footer class="bg-white py-12 border-t border-slate-100">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div class="flex items-center gap-2">
                    <i data-lucide="paw-print" class="w-6 h-6 text-primary"></i>
                    <span class="font-display font-bold text-xl text-slate-800">Agroleste</span>
                </div>
                
                <p class="text-slate-400 text-sm text-center md:text-right">
                    &copy; ${new Date().getFullYear()} Agroleste Teresina. Feito com carinho para pets.
                </p>
            </div>
        </footer>
    `;
};
