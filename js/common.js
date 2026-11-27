const pageLinks = [
    ['Inicio', 'inicio.html'],
    ['Nosotros', 'nosotros.html'],
    ['Servicios', 'servicios.html'],
    ['Noticias', 'blog.html'],
    ['Galería', 'galeria.html'],
    ['Contacto', 'contacto.html'],
    ['Creadoras', 'creadoras.html']
];

const pageTitle = document.title.split('|')[0].trim();
const currentFile = decodeURIComponent(window.location.pathname.split('/').pop() || '');
const pageSlug = currentFile.toLocaleLowerCase('es');
const header = document.querySelector('header');
const navigation = document.querySelector('nav');
const main = document.querySelector('main');

document.documentElement.lang = 'es';
document.body.classList.add('portal-page');

const themeColor = document.querySelector('meta[name="theme-color"]') || document.createElement('meta');
themeColor.name = 'theme-color';
themeColor.content = '#400409';
if (!themeColor.parentElement) document.head.append(themeColor);

if (header) {
    header.classList.add('portal-header');
    const heading = header.querySelector('h1');
    if (heading) {
        heading.textContent = pageTitle;
    } else {
        const title = document.createElement('h1');
        title.textContent = pageTitle;
        header.append(title);
    }

    const kicker = document.createElement('p');
    kicker.className = 'portal-kicker';
    kicker.textContent = 'I.E. Marcial Acharán y Smith';
    header.prepend(kicker);

    const tagline = document.createElement('p');
    tagline.className = 'portal-tagline';
    tagline.textContent = 'Disciplina · Conocimiento · Futuro';
    header.append(tagline);
}

if (navigation) {
    navigation.classList.add('portal-nav');
    navigation.setAttribute('aria-label', 'Navegación principal');
    navigation.replaceChildren();

    const brand = document.createElement('a');
    brand.className = 'portal-nav-brand';
    brand.href = './inicio.html';
    brand.setAttribute('aria-label', 'I.E. Marcial Acharán y Smith, inicio');

    const logo = document.createElement('img');
    logo.src = '../media/images/insignea.png';
    logo.alt = 'Insignia de la institución';
    brand.append(logo);
    navigation.append(brand);

    const list = document.createElement('ul');
    list.className = 'portal-nav-links';
    pageLinks.forEach(([label, file]) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = `./${file}`;
        link.textContent = label;
        if (pageSlug === file.toLocaleLowerCase('es')) {
            link.setAttribute('aria-current', 'page');
        }
        item.append(link);
        list.append(item);
    });
    navigation.append(list);
}

const addEmptyState = (title, message) => {
    const section = document.createElement('section');
    section.className = 'portal-empty-state';

    const heading = document.createElement('h2');
    heading.textContent = title;
    section.append(heading);

    const description = document.createElement('p');
    description.textContent = message;
    section.append(description);

    const actions = document.createElement('div');
    actions.className = 'portal-actions';
    const servicesLink = document.createElement('a');
    servicesLink.className = 'portal-button';
    servicesLink.href = './servicios.html';
    servicesLink.textContent = 'Ver servicios';
    actions.append(servicesLink);
    const contactLink = document.createElement('a');
    contactLink.className = 'portal-button portal-button-secondary';
    contactLink.href = './contacto.html';
    contactLink.textContent = 'Contactar con el colegio';
    actions.append(contactLink);
    section.append(actions);
    main.append(section);
};

const serviceInformation = {
    'certificado.html': {
        title: 'Certificados y constancias de estudio',
        intro: 'Guía para consultar cómo solicitar documentos que acrediten los estudios o las notas del estudiante.',
        cards: [
            {
                title: 'Antes de solicitar',
                items: [
                    'Indica si necesitas un certificado de estudios o una constancia de notas.',
                    'Ten a mano el nombre completo y DNI del estudiante, además del grado y los años cursados.'
                ]
            },
            {
                title: 'Confirma el trámite',
                items: [
                    'Consulta con la institución qué formato o documentos debes presentar.',
                    'Pregunta por el costo vigente, el plazo de entrega y la modalidad para recoger el documento.'
                ]
            }
        ],
        note: 'Los requisitos, costos y plazos pueden variar. Confírmalos con la institución antes de iniciar el trámite.',
        actions: [
            ['Contactar con el colegio', './contacto.html'],
            ['Volver a servicios', './servicios.html']
        ]
    },
    'matrìcula.html': {
        title: 'Proceso de matrícula',
        intro: 'Información para organizar la matrícula de estudiantes nuevos o la ratificación de matrícula.',
        cards: [
            {
                title: 'Estudiantes nuevos',
                items: [
                    'Consulta si hay vacantes y cuál es el cronograma vigente.',
                    'Pregunta qué documentos se requieren; ten a mano los DNI del estudiante y su apoderado.'
                ]
            },
            {
                title: 'Ratificación',
                items: [
                    'Confirma las fechas y el medio habilitado para ratificar la matrícula.',
                    'Verifica y actualiza los datos de contacto del estudiante y su apoderado.'
                ]
            }
        ],
        note: 'El cronograma, las vacantes y los documentos solicitados se confirman cada año con la institución.',
        actions: [
            ['Consultar con el colegio', './contacto.html'],
            ['Volver a servicios', './servicios.html']
        ]
    },
    'horarios.html': {
        title: 'Horarios escolares',
        intro: 'Solicita el horario que corresponde al grado y sección del estudiante, o consulta los horarios de atención a familias.',
        cards: [
            {
                title: 'Para consultar clases',
                items: [
                    'Indica el nivel, grado y sección del estudiante.',
                    'Si lo sabes, menciona también el turno para ubicar el horario correcto.'
                ]
            },
            {
                title: 'Atención a familias',
                items: [
                    'Explica qué área o persona necesitas contactar.',
                    'Confirma con la institución el horario de atención actualizado antes de acudir.'
                ]
            }
        ],
        note: 'Los horarios detallados pueden cambiar. Consulta con el colegio para confirmar la información vigente.',
        actions: [
            ['Consultar horarios', './contacto.html'],
            ['Volver a servicios', './servicios.html']
        ]
    },
    'material.html': {
        title: 'Material educativo',
        intro: 'Consulta cómo ubicar textos, guías de trabajo y otros recursos de aprendizaje para el estudiante.',
        cards: [
            {
                title: 'Qué información indicar',
                items: [
                    'Señala el grado y el área o curso que necesitas.',
                    'Especifica si buscas un texto, una guía, una actividad o material de recuperación.'
                ]
            },
            {
                title: 'Cómo acceder',
                items: [
                    'Consulta con el docente o tutor dónde se comparte el recurso.',
                    'Si se usa el correo institucional del estudiante, confirma cómo ingresar y recuperar el acceso.'
                ]
            }
        ],
        note: 'Los recursos disponibles dependen del grado y de las indicaciones docentes. Solicita los enlaces vigentes al colegio.',
        actions: [
            ['Consultar con el colegio', './contacto.html'],
            ['Volver a servicios', './servicios.html']
        ]
    },
    'convivencia.html': {
        title: 'Convivencia escolar',
        intro: 'La convivencia se construye con respeto, diálogo y colaboración entre estudiantes, familias y personal educativo.',
        cards: [
            {
                title: 'Solicitar orientación',
                items: [
                    'Comunícate con el tutor o con el área correspondiente de la institución.',
                    'Describe brevemente la situación y señala el grado y sección para que puedan orientarte.'
                ]
            },
            {
                title: 'Preparar una consulta',
                items: [
                    'Comparte cuándo ocurrió y qué apoyo necesitas.',
                    'Pregunta cuál es el canal adecuado y cómo coordinar una atención con la institución.'
                ]
            }
        ],
        note: 'Para recibir orientación sobre un caso concreto, contacta directamente al colegio.',
        actions: [
            ['Contactar con el colegio', './contacto.html'],
            ['Volver a servicios', './servicios.html']
        ]
    },
    'comitès.html': {
        title: 'Comités y reglamento',
        intro: 'Consulta los acuerdos, normas y documentos que orientan la organización y la convivencia de la comunidad educativa.',
        cards: [
            {
                title: 'Información que puedes solicitar',
                items: [
                    'Reglamento interno y acuerdos de convivencia vigentes.',
                    'Información sobre los comités y sus funciones dentro de la institución.'
                ]
            },
            {
                title: 'Cómo hacer la consulta',
                items: [
                    'Indica qué documento o comité necesitas conocer.',
                    'Confirma con la institución dónde consultar la versión vigente.'
                ]
            }
        ],
        note: 'Solicita siempre la versión actualizada de los documentos directamente al colegio.',
        actions: [
            ['Consultar con el colegio', './contacto.html'],
            ['Volver a servicios', './servicios.html']
        ]
    },
    'directorio.html': {
        title: 'Directorio institucional',
        intro: 'Encuentra los canales disponibles para comunicarte con la institución y acceder a otros contenidos del sitio.',
        cards: [
            {
                title: 'Contacto',
                items: [
                    'Correo institucional: acharanysmith@gmail.com.',
                    'Dirección: Jr. Colón 467, Centro Histórico, Trujillo, Perú.'
                ]
            },
            {
                title: 'Explora el sitio',
                items: [
                    'Visita la galería para conocer imágenes y actividades de la comunidad educativa.',
                    'Revisa la sección de servicios para encontrar trámites y recursos.'
                ]
            }
        ],
        note: 'Usa el formulario de contacto para enviar una consulta y revisar el horario de atención vigente.',
        actions: [
            ['Ir a contacto', './contacto.html'],
            ['Ver galería', './galeria.html'],
            ['Volver a servicios', './servicios.html']
        ]
    }
};

const addServiceInformation = ({ title, intro, cards, note, actions }) => {
    const section = document.createElement('div');
    section.className = 'portal-service-info';
    section.setAttribute('aria-labelledby', 'service-info-title');
    section.setAttribute('role', 'region');

    const heading = document.createElement('header');
    heading.className = 'portal-service-info-heading';
    const eyebrow = document.createElement('p');
    eyebrow.className = 'portal-service-info-eyebrow';
    eyebrow.textContent = 'Información para estudiantes y familias';
    const titleElement = document.createElement('h2');
    titleElement.id = 'service-info-title';
    titleElement.textContent = title;
    const description = document.createElement('p');
    description.textContent = intro;
    heading.append(eyebrow, titleElement, description);
    section.append(heading);

    const cardGrid = document.createElement('div');
    cardGrid.className = 'portal-service-info-grid';
    cards.forEach(({ title: cardTitle, items }) => {
        const card = document.createElement('article');
        card.className = 'portal-service-info-card';
        const cardHeading = document.createElement('h3');
        cardHeading.textContent = cardTitle;
        const list = document.createElement('ul');
        items.forEach((text) => {
            const item = document.createElement('li');
            item.textContent = text;
            list.append(item);
        });
        card.append(cardHeading, list);
        cardGrid.append(card);
    });
    section.append(cardGrid);

    const notePanel = document.createElement('aside');
    notePanel.className = 'portal-service-info-note';
    const noteHeading = document.createElement('h3');
    noteHeading.textContent = 'Importante';
    const noteText = document.createElement('p');
    noteText.textContent = note;
    notePanel.append(noteHeading, noteText);
    section.append(notePanel);

    const actionList = document.createElement('div');
    actionList.className = 'portal-service-info-actions';
    actions.forEach(([label, href], index) => {
        const link = document.createElement('a');
        link.className = index === 0 ? 'portal-button' : 'portal-button portal-button-secondary';
        link.href = href;
        link.textContent = label;
        actionList.append(link);
    });
    section.append(actionList);
    main.append(section);
};

if (main && !main.children.length) {
    if (pageSlug === 'contacto.html') {
        const heading = document.createElement('h2');
        heading.className = 'portal-section-title';
        heading.textContent = 'Estamos para atenderte';
        main.append(heading);

        const contactLayout = document.createElement('div');
        contactLayout.className = 'portal-contact-layout';

        const grid = document.createElement('section');
        grid.className = 'portal-contact-grid';
        grid.setAttribute('aria-label', 'Información de contacto');

        const addContactCard = (title, content) => {
            const card = document.createElement('article');
            card.className = 'portal-contact-card';
            const cardHeading = document.createElement('h2');
            cardHeading.textContent = title;
            card.append(cardHeading);
            card.append(content);
            grid.append(card);
        };

        const address = document.createElement('address');
        address.textContent = 'Jr. Colón Nº 467, Trujillo, Perú';
        addContactCard('Dirección', address);

        const phone = document.createElement('p');
        const phoneLink = document.createElement('a');
        phoneLink.href = 'tel:+51978838793';
        phoneLink.textContent = '(+51) 978 838 793';
        phone.append(phoneLink);
        addContactCard('Teléfono', phone);

        const email = document.createElement('p');
        const emailLink = document.createElement('a');
        emailLink.href = 'mailto:acharanysmith@gmail.com';
        emailLink.textContent = 'acharanysmith@gmail.com';
        email.append(emailLink);
        addContactCard('Correo electrónico', email);

        const hours = document.createElement('p');
        hours.textContent = 'Lunes a viernes: 8:00 a.m. a 1:00 p.m. y 2:00 p.m. a 4:45 p.m.';
        hours.dataset.localeHours = hours.textContent;
        addContactCard('Horario de atención', hours);
        const contactDetails = document.createElement('div');
        contactDetails.className = 'portal-contact-details';
        contactDetails.append(grid);

        const mapCard = document.createElement('section');
        mapCard.className = 'portal-contact-map';
        mapCard.setAttribute('aria-labelledby', 'contact-map-title');
        const mapHeading = document.createElement('h2');
        mapHeading.id = 'contact-map-title';
        mapHeading.textContent = 'Ubicación';

        const map = document.createElement('iframe');
        map.title = 'Mapa de ubicación de la I.E. Marcial Acharán y Smith';
        map.src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.937632045415!2d-79.02499379999999!3d-8.107833299999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91ad3d85d542d2ef%3A0xc7b7c201eeedb361!2sInstituci%C3%B3n%20Educativa%20Marcial%20Achar%C3%A1n%20y%20Smith!5e0!3m2!1ses-419!2spe!4v1794326352558!5m2!1ses-419!2spe';
        map.loading = 'lazy';
        map.referrerPolicy = 'strict-origin-when-cross-origin';
        map.allowFullscreen = true;
        mapCard.append(mapHeading, map);
        contactDetails.append(mapCard);
        contactLayout.append(contactDetails);

        const formCard = document.createElement('section');
        formCard.className = 'portal-contact-form-card';

        const formHeading = document.createElement('h2');
        formHeading.textContent = 'Envíanos un mensaje';
        formCard.append(formHeading);

        const formDescription = document.createElement('p');
        formDescription.className = 'portal-contact-form-description';
        formDescription.id = 'contact-form-description';
        formDescription.textContent = 'Completa el formulario y prepara tu consulta para enviarla por correo electrónico.';
        formCard.append(formDescription);

        const formError = document.createElement('p');
        formError.className = 'portal-contact-form-error';
        formError.id = 'contact-form-error';
        formError.setAttribute('role', 'alert');
        formError.hidden = true;
        formError.textContent = 'Revisa los campos obligatorios y el formato del correo electrónico.';
        formCard.append(formError);

        const form = document.createElement('form');
        form.id = 'contact-form';
        form.action = 'mailto:acharanysmith@gmail.com';
        form.method = 'post';
        form.enctype = 'text/plain';
        form.noValidate = true;
        form.setAttribute('aria-describedby', 'contact-form-description');

        const addFormField = (id, labelText, type) => {
            const field = document.createElement('div');
            field.className = 'portal-form-field';

            const label = document.createElement('label');
            label.htmlFor = id;
            label.textContent = labelText;

            const input = document.createElement(type === 'textarea' ? 'textarea' : 'input');
            input.id = id;
            input.name = id;
            input.required = true;
            input.setAttribute('aria-describedby', 'contact-form-description');
            if (type === 'textarea') {
                input.rows = 5;
            } else {
                input.type = type;
                if (type === 'text') input.autocomplete = id === 'contact-name' ? 'name' : 'off';
                if (type === 'email') input.autocomplete = 'email';
            }

            field.append(label, input);
            form.append(field);
        };

        addFormField('contact-name', 'Nombre completo', 'text');
        addFormField('contact-email', 'Correo electrónico', 'email');
        addFormField('contact-subject', 'Asunto', 'text');
        addFormField('contact-message', 'Mensaje', 'textarea');

        const submit = document.createElement('button');
        submit.className = 'portal-button';
        submit.type = 'submit';
        submit.textContent = 'Preparar correo';
        form.append(submit);

        const formNote = document.createElement('p');
        formNote.className = 'portal-contact-form-note';
        formNote.textContent = 'Se abrirá tu aplicación de correo; podrás revisar y enviar el mensaje desde allí.';
        formCard.append(form, formNote);

        contactLayout.append(formCard);
        main.append(contactLayout);
    } else if (pageSlug === 'galeria.html') {
        const heading = document.createElement('h2');
        heading.className = 'portal-section-title';
        heading.id = 'gallery-title';
        heading.textContent = 'Nuestra historia en imágenes';
        main.append(heading);

        const intro = document.createElement('p');
        intro.className = 'portal-gallery-intro';
        intro.textContent = 'Explora los recuerdos de la institución organizados por período, desde 1985 hasta la actualidad.';
        main.append(intro);

        const periods = [
            ['1985-1994', '1985–1994'],
            ['1995-2004', '1995–2004'],
            ['2005-2015', '2005–2015'],
            ['2025', '2025'],
            ['2026-present', '2026–Actualidad']
        ];

        const filters = document.createElement('div');
        filters.className = 'portal-gallery-filters';
        filters.setAttribute('role', 'group');
        filters.setAttribute('aria-label', 'Filtrar fotografías por período');

        const addFilter = (label, period, isActive = false) => {
            const button = document.createElement('button');
            button.className = 'portal-gallery-filter';
            button.type = 'button';
            button.textContent = label;
            button.dataset.galleryFilter = period;
            button.setAttribute('aria-pressed', String(isActive));
            filters.append(button);
        };

        addFilter('Todas', 'all', true);
        periods.forEach(([key, label]) => addFilter(label, key));
        main.append(filters);

        const galleryStatus = document.createElement('p');
        galleryStatus.className = 'portal-gallery-status';
        galleryStatus.setAttribute('role', 'status');
        galleryStatus.setAttribute('aria-live', 'polite');
        galleryStatus.textContent = 'Se muestran todos los períodos.';
        main.append(galleryStatus);

        const periodImages = {
            '1985-1994': [
                'https://i.pinimg.com/736x/8a/c4/d2/8ac4d27df036238beb1a7757f1f2a67e.jpg',
                'https://i.pinimg.com/1200x/0c/d7/19/0cd7192e469455331ba84c28335e5248.jpg',
                'https://i.pinimg.com/736x/a9/05/37/a90537937cdb703a3e42ea7497a8587e.jpg',
                'https://i.pinimg.com/736x/ce/1e/61/ce1e61860ab4276a7124f3ad89144f05.jpg',
                'https://i.pinimg.com/736x/b7/75/7d/b7757dac3ed245a877b528616ced298f.jpg',
                'https://i.pinimg.com/736x/a7/a2/65/a7a265acf6c95ea748d0c9e093761feb.jpg',
                'https://i.pinimg.com/736x/54/90/1b/54901b6162a9c226432abfdfd74d2914.jpg',
                'https://i.pinimg.com/736x/9f/8f/e4/9f8fe43103d8aefec87792b34bcda15f.jpg',
                'https://i.pinimg.com/736x/43/dd/f4/43ddf422ef051b15b23357b7ba260ebd.jpg'
            ],
            '1995-2004': [
                'https://i.pinimg.com/736x/32/58/8a/32588a419d5f5cad1c8c7fd92e796bda.jpg',
                'https://i.pinimg.com/1200x/fe/3a/ea/fe3aea079e1b10e27ec9c0e329929b1f.jpg',
                'https://i.pinimg.com/736x/7b/b2/95/7bb2953a39cea65903d7b2fcd2371cb2.jpg',
                'https://i.pinimg.com/1200x/fb/e6/9c/fbe69c0a67ef6fe6e5171bb1d3fc6bca.jpg',
                'https://i.pinimg.com/1200x/0b/51/1d/0b511d6ee3c2e7779e784534c5b72555.jpg',
                'https://i.pinimg.com/736x/56/47/b0/5647b0acb9247ed291eb1ab45c1f3a40.jpg',
                'https://i.pinimg.com/736x/1c/45/56/1c4556d8884900bfe4574fa1f1749832.jpg'
            ],
            '2005-2015': [
                'https://i.pinimg.com/1200x/29/f2/4c/29f24c2937d78eae0bfc93a09fbf4238.jpg',
                'https://i.pinimg.com/736x/0a/e5/ad/0ae5ade0534a25f521e208196cd45dba.jpg',
                'https://i.pinimg.com/736x/dd/0a/bd/dd0abd5e65f7f30761d8f9b474bb2279.jpg',
                'https://i.pinimg.com/736x/53/1c/08/531c08ff9a903a970ed970389e415249.jpg',
                'https://i.pinimg.com/736x/30/83/be/3083be805a74cb0d74573340cea850c1.jpg',
                'https://i.pinimg.com/1200x/33/38/f8/3338f81c04f4122fa9ba4a82678cbfe1.jpg',
                'https://i.pinimg.com/736x/3e/05/e3/3e05e3f105b50dc43780c65c33787918.jpg',
                'https://i.pinimg.com/736x/84/aa/3d/84aa3d4e8d860acf644b2955823ddc3a.jpg',
                'https://i.pinimg.com/736x/0c/b4/5b/0cb45b1d08f17db67dc17eee75b6cc99.jpg'
            ],
            '2025': [
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/491973477_1214402850688722_6756516895122570988_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFwIyOY-SsHgHs74tsTWhf7UGz7lcxRXzpQbPuVzFFfOoXc0ZebdVK-GOG8D8Q9bnpb2ZzPZNGevJ2dlEGVIOJE&_nc_ohc=SN4VXGymWu4Q7kNvwEGpAkG&_nc_oc=AdrEx--vL8F1UxgPKMDgMpKWtrTkXQFk6_Bg-u9x-B4ISefldFUK9I_QV8qFnuUHqBg&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=NRZvssFIbnnysdAlOGmOeg&_nc_ss=7b3a8&oh=00_AQSXd2MGh-vyFV79rOGg04_XNcupPs2NAPfKqk69qOcAuw&oe=6B0D861A',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/491925999_1214403097355364_2587778135886911125_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeE8pdYVPK1ZDboUtnTUJ3TNc7gMvhz2eRFzuAy-HPZ5EbxXJOW9H1ipI3s1asAsZJRVqNMsAtaVW78CqLV5b46z&_nc_ohc=eL4lMQXsWtIQ7kNvwGrrz6G&_nc_oc=Adp2A2oDeIV3FL1W1G3G1_XJsqDuaZTT2EJjyXTEsCsD_WRqoezMLwCEwh20CSNXAUE&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=bD-HOABoGmS9okDJh-srdQ&_nc_ss=7b3a8&oh=00_AQTJrghkbFmBdchTElsYoA1pqXoDqfcFfSDuJrCAK-zwhQ&oe=6B0D521A',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/490785873_1213955184066822_3826707528866711342_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx960x720&ctp=s960x720&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFAhZ5G2Fg3v8bZPc6FYR76vEqhwv4-qM68SqHC_j6ozoIi025WYLI4E_mgtttyipic4bW5oDZTqFMgGDL51EgG&_nc_ohc=II0AcJuunrwQ7kNvwGJRVQt&_nc_oc=AdrxojUITz-5GEVUJnk3QF6whP8vOwFAR8Mzka6_RNf4T4Ay9sTMGY352xYKvryBlBY&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=KWMLTioSxAwN6V9LHEylpA&_nc_ss=7b3a8&oh=00_AQQpPqQ16V45hMsSQApB4fujToxNIueMGSTCEqhN1ZO-HA&oe=6B0D5265',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/491937357_1214402947355379_3740978464713307743_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeE1uWG1nWxujDFTQHUvSxqc374eNSevJevfvh41J68l62K9Vo3CdyXQTLT7otU33P29L0gRn4f4AlIBKHL6AbzQ&_nc_ohc=377QLZLQWsUQ7kNvwESiTiu&_nc_oc=Adqc9j58II6raU5ueGnkrm1heeAvdc46HzHo3_fwsK2twufJ40eb8VYVdqQfMHNZA_U&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=cXsWpKokjjiBcKycBstxLQ&_nc_ss=7b3a8&oh=00_AQTwhrYNPhMY0_qpDkmxx-2ONpcLWKRZ7sNev7b1evC3sw&oe=6B0D5110',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/491972503_1214403057355368_2722084805518545198_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEjROziTHlU2udzGVKLrg4LMycRgtg8ejozJxGC2Dx6OtInnQzJjDz1iLLeXR5iw0SXdB5-0_dPpd8wQDHkCM-a&_nc_ohc=UPz2mBiRIvAQ7kNvwEAJr7E&_nc_oc=AdoyEchqqYKAGsbgohWL2NMXe_fIX_xsLPyn0xiwY4q9Bz8y44MCSMoEAbeJuBpS9Ik&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=iFtsOT4DALRxwgr-C5J3kw&_nc_ss=7b3a8&oh=00_AQRaDXZtXp0iULYaPDv6zhmdzSqPn-FqoiKNBOvVwhUaIg&oe=6B0D81E5',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/523257855_1296642079131465_8950271567480139817_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF_O759jFnHx8h0TeJ1T92ruaQLrV0MtjW5pAutXQy2NX9NTw-fiftIXvSF_7XgXXBc6w-kEMyNC7etbwvqQWWI&_nc_ohc=1dCyQGMBtjgQ7kNvwGhx3Wd&_nc_oc=AdoB7tfu6XQ4Jz712SbJlm1-OFjm7g9qMKEz22k5pOgDctGKgFD2CFrrWbnNANg-BEc&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=D3dRf-ejK4hQnRhDqtSHbg&_nc_ss=7b3a8&oh=00_AQT6-v5XaEWquY1XBNX6uYPp0sVu2brMIyzwZWtFHehGRg&oe=6B0D81B8',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/520618988_1296642765798063_3545374092358415089_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFvAKNu_Qu3oE5PICWiqUkbk1LD6x8LLWuTUsPrHwsta3O-OO5CtBRM7SQUFUanGf3SUF2OnU4tYQ1LpHPyCrFs&_nc_ohc=MithUoG1WAIQ7kNvwF8DhkT&_nc_oc=AdrbIa7vIuKQ6cKV7aduyxo6MTsvcEiQ6bcknfuN9hmvm3PR8iqGkl41PnLflCTrj08&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=zeMx95VRvv1A7Ul1GFdL7A&_nc_ss=7b3a8&oh=00_AQRqWqOgdMVy33jjgmaKGY0KCEyGyyow9Pa8RD8CXHZwsg&oe=6B0D5A25',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/523253263_1296647855797554_6764488163293871925_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFe_qnaSL3EVcww9lUXzg8SiNgqUUAm-vaI2CpRQCb69pq6LtotMakyANZRRZgMayL2bsktqjhJs3DjRKNL39M9&_nc_ohc=VN_gp9hcPZ4Q7kNvwFSGPKj&_nc_oc=AdoIagi7QbWQS5iMSLM8qk8dYBBQUwadoNMHnr5bs6g-qi1jSLRwPR_tzc8BPUIMqoo&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=oUPS2N0dON7pbt6a6KF31w&_nc_ss=7b3a8&oh=00_AQQVXVzeK02E7O3-8w83y7lL2gu72nhcP5B2JcOvXKZESw&oe=6B0D5344'
            ],
            '2026-present': [
                ['../media/images/I.E.%20Centenaria.jpg', 'Comunidad educativa en una actividad cívica'],
                ['../media/images/DICTTIVA.jpg', 'Estudiantes reunidos en el patio escolar'],
                ['../media/images/estudiantes-aula.jpg', 'Estudiantes participando en clase'],
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/520923449_1296647955797544_5252195601908708917_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeE6roVwCDjJ-GUoaKOU2EUfY5a9LxlDFx9jlr0vGUMXH8Tb9rrR4Oq50xjNf8QGXVV6inHlSV_dNjAFDpXKy8z6&_nc_ohc=xNR6Hl5bO3YQ7kNvwFnnG9_&_nc_oc=AdrBN6hGfd2qWqTov7gZ_PyYC5Q1-zx3Qa79YxtN820dHMVFs6hR7srTqQlY7JImVjQ&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=n8pApsqViGUGYBCHn1Epvg&_nc_ss=7b3a8&oh=00_AQRp04_i1g_ZZm8xxQq6InMKbLMBZD9fXDMrVPqURa1Bnw&oe=6B0D85F8',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/521656551_1296651099130563_8169105503364601909_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x1204&ctp=s1600x1204&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeE7BIkXfr_AUp4kOFpNsai02kPH7NlS_37aQ8fs2VL_foBqzcVQt3NKoImM82gsiQLcpBCkgisp8mU_oN7NhKC9&_nc_ohc=YiYSnCynU1sQ7kNvwG-Gzle&_nc_oc=Adr1TGDybw_0fDYASM4h-IVttcjz7-3RQpZS3drxw07O7eMk3ZLBEAgQN90zIYscjwE&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=Hlb-MuOw3sfmaulNEwEwYg&_nc_ss=7b3a8&oh=00_AQRdJrxQAPNn1jwZ8CfTLjFVRLRcgeHob6ap_x6GXG3EWQ&oe=6B0D7916',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/524131695_1298947792234227_2851192588820828062_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEFuJKOMUAEQmOQ8gOrOu4kRk8tkfSe-VZGTy2R9J75Vl0DQQFIhvlL7Y5nWp_W-xxzvtN4HkyZMtP9TWx_NgPb&_nc_ohc=1KBG82teBHAQ7kNvwEFiuPG&_nc_oc=AdrT6qBRgJGLFJmO7AUzmg6iaVGSFK71gMdv53KnhYThXT5iiNNWDL_B1OojxPIXeAE&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=7TQuV1SUlJEkBFtjokmI7A&_nc_ss=7b3a8&oh=00_AQSI1T4Ir500uUTV0JS1mxxHBOXFbYUIrYvx4yCqqcHaVw&oe=6B0D8451',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/522874521_1298960532232953_1640092920363838068_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHyEe4VXA-xlRv3U2e0ydYcITc2ViVPqN4hNzZWJU-o3hsP7uwgTMi0iu-y49LTnHx-yl1oQ_mgR1JynHW5v_E9&_nc_ohc=AfdkOZ1fhe4Q7kNvwH2ggIh&_nc_oc=AdoTrvnMSpkKE3jyUerGhw7f0RIAmEIzokoOw8LwF1MgqEj_YA211lFfP_CWqsuUIhs&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=Wc7gbNTG_c33L07zlUMEQg&_nc_ss=7b3a8&oh=00_AQQ9zRBPSCsMmyfEXxrGy_jrjxSa2NGwJbc99XI6yAPOwg&oe=6B0D650B',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/593553871_1420222470106758_115143819937369067_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHUl6vlxPyYUyH9TKyIyh_HWqvhMlmMAHVaq-EyWYwAdU1-kYeGfK-KSEZo0B5deeiVMMINN8fpQ7C0Ayo7nlpL&_nc_ohc=pExpxM50ZX8Q7kNvwGi9MXS&_nc_oc=Ado6S0XiQxmVzCZKCpr-S1os_N75OXP87YkepRL-Od8xM9I3_ICQ_9HQHo0hK9Kr_PY&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=2JwKCtc7sbWpLBcj12ErLg&_nc_ss=7b3a8&oh=00_AQTe_431uIUJhmhiqGxPnWf3l0z8NtLEmqKPKXSIC139jA&oe=6B0D85ED',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/599941765_1431636412298697_7173419648235555300_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHZ770m2IuhdUD6oB86BiJg3YFnGw0qAVjdgWcbDSoBWFJQoJi_tgOMpFvyBWcY6B00wFNtr1O0-ToFQwWRPNxB&_nc_ohc=_6ZLp-V7zA8Q7kNvwFRy4qw&_nc_oc=Adp-WleQbVaXLNaIk2X-t1Q9yrxR-aVdwg4o-hTSMskRGVbREnSe3K7gNKkiTMgCg4E&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=av3leD4pwaLGwhl3iKuDOQ&_nc_ss=7b3a8&oh=00_AQRbrQLCgG3exL7MnVhLrkVa6q72Y3U0xa6LvjCjc9O6_Q&oe=6B0D870C',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/597996311_1431639125631759_2086010552631520016_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEkALXD7bGQNWY-GCQR7Y7tGwfLeHcqxQcbB8t4dyrFB5ldDhdM9Klm677XEcmqfY_6lrCW628AGaUn-vaeYnCP&_nc_ohc=uePENzp-7cAQ7kNvwH9eZds&_nc_oc=Adrt6eFsLLtlRCoyjU7CkE2hRkYYHt39Pzg-R-MkCgt7Mxcd85waIQ3Is785z5SPubU&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=J9f2cQycZOQzAWiXDlyDPw&_nc_ss=7b3a8&oh=00_AQS_F9AL9OBl8wRtWtiOar-AfAbz_Txz8T7J49McZxnuyw&oe=6B0D8186',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/600326437_1431641472298191_8923466422655436790_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEJR7gvKIVK44iK43x8nfyTG6y4Puv9vhkbrLg-6_2-GWeXn-_TTC5TRzJlJS9GutQedIkfumKTD1v2Ojfg5BOj&_nc_ohc=ya5PTe_Jqg4Q7kNvwEXyfrG&_nc_oc=AdoyFw9aCGhe9xdjo_XB_BMybKhbhxASHzFMR9a1PW-6jqQ_HZwzCtqNqmu9ASbLJcfE&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=zY7RhUphbtZiu6wyIKuUuA&_nc_ss=7b3a8&oh=00_AQTZM-TCapRdhgvfV4GMJIzNgJSf7PRX_pm93G8I6T5vIw&oe=6B0D8B12',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/599581944_1431641462298192_7270240497277522933_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHFzDS-aXZViOovhiwXvuBgQ4L6i6vZ1EdDgvqLq9nURwQW3SahGNcKD5FGWIBmw_UpQjqlbZSHw1StR-i9FDFi&_nc_ohc=SUbldppBnOUQ7kNvwHTBReI&_nc_oc=AdpaolTVT7oPxaHfpzUznGxYciafh8y9uSEUWEPYMJvmid11JP-MgJcfTJOnd4WJ30Y&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=osmDdzE-T3uFyHH85Ewo8Q&_nc_ss=7b3a8&oh=00_AQQHj28tEjkuRmEv-lzxB-9GQW_DdrgnrFfZtiW_Sdp3-A&oe=6B0D6F02',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/546357425_1340722558056750_5731421388529780280_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGEGnBb9G0tJAmn6KSQYEKRcMEpZXpLbMtwwSllektsy2A3__k6590SZj_pPrfSVT5Y-qz1hwBdvSNtidM-f3GS&_nc_ohc=QrN13VDvb8sQ7kNvwGYp-yj&_nc_oc=Ado4Z_QgfZz83CQLj3jMLPIO5QNVe93d4Yfyous8Rm1uXZx5Oe1Pqo7sRu22N0othpI&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=O8VXWsyxbiBhjXAaDUBcUg&_nc_ss=7b3a8&oh=00_AQRcj4KfE-Lcp0rMBulfONX4Pfk-kW_TCfIPTZI9RON4ag&oe=6B0D7B00',
                'https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/523955074_1298947745567565_5995652330050765969_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFt7-BXi8y4g2rezBpzJ_bjdHl0HsxmOpF0eXQezGY6kfk5SKgVixnRQuqbz2Rtb4wE2ujgStdK3RfsSgJHUvHL&_nc_ohc=o2q1NQ1m7b8Q7kNvwE6JEC8&_nc_oc=AdoUrEZuWpSMwgWYcYE2mEqYos6HMhhaL60rc_SMp_6YAkkwVNA_fA1KDCGCQiFyfSQ&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=ab5f_JEwZrnolWoplyKYNg&_nc_ss=7b3a8&oh=00_AQQkWkrloI3RECdsuMm7qj1XhneueJcWRmzoWTfs0_UPiA&oe=6B0D6E6C'
            ]
        };

        Object.entries(periodImages).forEach(([period, urls]) => {
            const periodLabel = periods.find(([key]) => key === period)[1];
            periodImages[period] = urls.map((photo, index) => Array.isArray(photo)
                ? photo
                : [photo, `Recuerdo institucional ${periodLabel} (${index + 1})`]);
        });

        const viewer = document.createElement('dialog');
        viewer.className = 'portal-gallery-viewer';
        viewer.setAttribute('aria-label', 'Visor de fotografías');

        const viewerClose = document.createElement('button');
        viewerClose.className = 'portal-gallery-viewer-close';
        viewerClose.type = 'button';
        viewerClose.textContent = 'Cerrar';
        viewerClose.setAttribute('aria-label', 'Cerrar fotografía ampliada');
        viewerClose.autofocus = true;
        viewerClose.addEventListener('click', () => viewer.close());

        const viewerImage = document.createElement('img');
        viewerImage.className = 'portal-gallery-viewer-image';
        viewerImage.alt = '';

        const viewerCaption = document.createElement('p');
        viewerCaption.className = 'portal-gallery-viewer-caption';

        const viewerControls = document.createElement('div');
        viewerControls.className = 'portal-gallery-viewer-controls';

        const viewerPrevious = document.createElement('button');
        viewerPrevious.type = 'button';
        viewerPrevious.className = 'portal-gallery-viewer-nav';
        viewerPrevious.textContent = 'Anterior';
        viewerPrevious.addEventListener('click', () => {
            if (currentPhotoIndex > 0) {
                currentPhotoIndex -= 1;
                updateViewer();
            }
        });

        const viewerCount = document.createElement('p');
        viewerCount.className = 'portal-gallery-viewer-count';
        viewerCount.setAttribute('aria-live', 'polite');

        const viewerNext = document.createElement('button');
        viewerNext.type = 'button';
        viewerNext.className = 'portal-gallery-viewer-nav';
        viewerNext.textContent = 'Siguiente';
        viewerNext.addEventListener('click', () => {
            if (currentPhotoIndex < currentPhotos.length - 1) {
                currentPhotoIndex += 1;
                updateViewer();
            }
        });

        let currentPhotos = [];
        let currentPhotoIndex = 0;
        let currentPeriodLabel = '';
        const updateViewer = () => {
            const [src, caption] = currentPhotos[currentPhotoIndex];
            viewerImage.src = src;
            viewerImage.alt = caption;
            viewerCaption.textContent = caption;
            viewerCount.textContent = `Foto ${currentPhotoIndex + 1} de ${currentPhotos.length} · ${currentPeriodLabel}`;
            viewerPrevious.disabled = currentPhotoIndex === 0;
            viewerNext.disabled = currentPhotoIndex === currentPhotos.length - 1;
        };

        viewer.addEventListener('click', (event) => {
            if (event.target === viewer) viewer.close();
        });
        viewerControls.append(viewerPrevious, viewerCount, viewerNext);
        viewer.append(viewerClose, viewerImage, viewerCaption, viewerControls);
        document.body.append(viewer);

        periods.forEach(([key, label]) => {
            const section = document.createElement('section');
            section.className = 'portal-gallery-period';
            section.dataset.galleryPeriod = key;
            section.setAttribute('aria-labelledby', `gallery-period-${key}`);

            const sectionHeading = document.createElement('h3');
            sectionHeading.id = `gallery-period-${key}`;
            sectionHeading.textContent = label;
            section.append(sectionHeading);

            const images = periodImages[key];
            if (images) {
                const gallery = document.createElement('div');
                gallery.className = 'portal-gallery-grid';
                images.forEach(([src, caption], index) => {
                    const figure = document.createElement('figure');
                    const photoButton = document.createElement('button');
                    photoButton.className = 'portal-gallery-photo';
                    photoButton.type = 'button';
                    photoButton.setAttribute('aria-label', `Ampliar foto ${index + 1}: ${caption}`);

                    const image = document.createElement('img');
                    image.src = src;
                    image.alt = caption;
                    image.loading = 'lazy';
                    image.decoding = 'async';
                    photoButton.append(image);

                    const description = document.createElement('figcaption');
                    description.textContent = caption;
                    photoButton.addEventListener('click', () => {
                        currentPhotos = images;
                        currentPhotoIndex = index;
                        currentPeriodLabel = label;
                        updateViewer();
                        viewer.showModal();
                    });
                    figure.append(photoButton, description);
                    gallery.append(figure);
                });
                section.append(gallery);
            } else {
                const emptyMessage = document.createElement('p');
                emptyMessage.className = 'portal-gallery-empty';
                emptyMessage.textContent = 'Aún no hay fotografías registradas para este período.';
                section.append(emptyMessage);
            }
            main.append(section);
        });

        filters.addEventListener('click', (event) => {
            const button = event.target.closest('[data-gallery-filter]');
            if (!button) return;

            const selectedPeriod = button.dataset.galleryFilter;
            filters.querySelectorAll('[data-gallery-filter]').forEach((filter) => {
                filter.setAttribute('aria-pressed', String(filter === button));
            });

            const visiblePeriods = [...main.querySelectorAll('[data-gallery-period]')]
                .filter((section) => selectedPeriod === 'all' || section.dataset.galleryPeriod === selectedPeriod);
            main.querySelectorAll('[data-gallery-period]').forEach((section) => {
                section.hidden = !visiblePeriods.includes(section);
            });

            galleryStatus.textContent = selectedPeriod === 'all'
                ? 'Se muestran todos los períodos.'
                : `Período seleccionado: ${periods.find(([key]) => key === selectedPeriod)[1]}.`;
        });
    } else if (serviceInformation[pageSlug]) {
        addServiceInformation(serviceInformation[pageSlug]);
    } else if (pageSlug === 'blog.html') {
        const section = document.createElement('section');
        section.className = 'portal-news';

        const heading = document.createElement('h2');
        heading.className = 'portal-section-title';
        heading.textContent = 'Noticias de la institución';

        const intro = document.createElement('p');
        intro.className = 'portal-gallery-intro';
        intro.textContent = 'Consulta las publicaciones de Facebook y visita el canal de YouTube de la institución.';

        const newsLinks = document.createElement('div');
        newsLinks.className = 'portal-news-links';

        const pageLink = document.createElement('a');
        pageLink.className = 'portal-button';
        pageLink.href = 'https://www.facebook.com/profile.php?id=100063570547522';
        pageLink.target = '_blank';
        pageLink.rel = 'noopener noreferrer';
        pageLink.textContent = 'Ver página completa en Facebook';

        const youtubeLink = document.createElement('a');
        youtubeLink.className = 'portal-button';
        youtubeLink.href = 'https://www.youtube.com/@donaldo2011';
        youtubeLink.target = '_blank';
        youtubeLink.rel = 'noopener noreferrer';
        youtubeLink.textContent = 'Ver videos en YouTube';
        newsLinks.append(pageLink);

        const embed = document.createElement('div');
        embed.className = 'portal-news-embed';

        const facebookUrl = new URL('https://www.facebook.com/plugins/page.php');
        facebookUrl.search = new URLSearchParams({
            href: pageLink.href,
            tabs: 'timeline',
            width: '500',
            height: '900',
            small_header: 'false',
            adapt_container_width: 'true',
            hide_cover: 'false',
            show_facepile: 'true'
        }).toString();

        const facebookFrame = document.createElement('iframe');
        facebookFrame.src = facebookUrl.toString();
        facebookFrame.title = 'Publicaciones de la página de Facebook de la institución';
        facebookFrame.loading = 'lazy';
        facebookFrame.referrerPolicy = 'no-referrer-when-downgrade';
        facebookFrame.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture';
        embed.append(facebookFrame);

        const newsContent = document.createElement('div');
        newsContent.className = 'portal-news-content';

        const youtubeCard = document.createElement('aside');
        youtubeCard.className = 'portal-news-channel';
        youtubeCard.setAttribute('aria-label', 'Canal de YouTube');

        const youtubeMark = document.createElement('span');
        youtubeMark.className = 'portal-news-channel-mark';
        youtubeMark.setAttribute('aria-hidden', 'true');
        youtubeMark.textContent = '▶';

        const youtubeEyebrow = document.createElement('p');
        youtubeEyebrow.className = 'portal-news-channel-eyebrow';
        youtubeEyebrow.textContent = 'Canal de YouTube';

        const youtubeHeading = document.createElement('h3');
        youtubeHeading.textContent = 'Donaldo Vargas';

        const youtubeDescription = document.createElement('p');
        youtubeDescription.className = 'portal-news-channel-description';
        youtubeDescription.textContent = 'Mira los videos y novedades publicados en el canal.';

        youtubeCard.append(youtubeMark, youtubeEyebrow, youtubeHeading, youtubeDescription, youtubeLink);
        newsContent.append(embed, youtubeCard);
        section.append(heading, intro, newsLinks, newsContent);
        main.append(section);
    } else {
        addEmptyState(
            `Información de ${pageTitle}`,
            'Esta sección está preparada para compartir información oficial. Para conocer los detalles disponibles, consulta con la institución.'
        );
    }
}

if (main) {
    main.querySelectorAll('section').forEach((section) => {
        const articles = section.querySelectorAll('article');
        if (!articles.length) return;
        section.classList.add('portal-grid');

        articles.forEach((article) => {
            article.querySelectorAll('img').forEach((image) => {
                if (!image.getAttribute('src')) image.remove();
            });
            if (pageSlug === 'servicios.html' && !article.querySelector('p')) {
                const serviceLink = article.querySelector('a');
                const description = document.createElement('p');
                description.textContent = serviceLink
                    ? `Consulta la sección de ${serviceLink.textContent.trim()} y comunícate con el colegio para conocer los detalles vigentes.`
                    : 'Consulta con la institución para conocer los detalles vigentes.';
                article.append(description);
            }
        });
    });
}

if (main) {
    const revealCards = [...main.querySelectorAll(
        '.portal-section-title, .portal-gallery-intro, .portal-grid > article, .portal-contact-card, .portal-contact-map, .portal-gallery-grid > figure'
    )];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    revealCards.forEach((card, index) => {
        card.dataset.cardReveal = '';
        card.style.setProperty('--card-reveal-delay', `${(index % 4) * 100}ms`);
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
        revealCards.forEach((card) => card.classList.add('is-visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

        revealCards.forEach((card) => revealObserver.observe(card));
    }
}
