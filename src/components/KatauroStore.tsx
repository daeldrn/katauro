"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cube,
  Envelope,
  Heart,
  House,
  InstagramLogo,
  Leaf,
  Lightbulb,
  MapPin,
  List,
  Phone,
  Sparkle,
  Sun,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import type { LampVariant } from "./LampScene";

type Category = "Todas" | "Colgantes" | "De mesa" | "De pie" | "Apliques" | "Decorativas";

type Product = {
  id: string;
  name: string;
  category: Exclude<Category, "Todas">;
  image: string;
  alt: string;
  material: string;
  description: string;
  details: string[];
};

const LampScene = dynamic(() => import("./LampScene"), {
  ssr: false,
  loading: () => <div className="viewer-loading">Preparando el modelo 3D…</div>,
});

const categories: Category[] = ["Todas", "Colgantes", "De mesa", "De pie", "Apliques", "Decorativas"];
const productModelVariants: Partial<Record<string, LampVariant>> = {
  "trama-natural": "woven",
  "cupula-brass": "dome",
  "gota-minimal": "cone",
};

const products: Product[] = [
  {
    id: "trama-natural",
    name: "Trama Natural",
    category: "Colgantes",
    image: "/images/_DER3651.jpg.jpeg",
    alt: "Pantallas colgantes tejidas en fibras naturales",
    material: "Fibras naturales",
    description: "Una trama abierta que deja pasar la luz y dibuja sombras cálidas sobre el espacio.",
    details: ["Tejido artesanal", "Luz ambiental", "Ideal para comedor y sala"],
  },
  {
    id: "esfera-vintage",
    name: "Esfera Vintage XL",
    category: "Decorativas",
    image: "/images/_DER3609.jpg.jpeg",
    alt: "Bombilla de filamento cálido en una luminaria decorativa de fibras",
    material: "Vidrio y filamento",
    description: "El carácter del filamento clásico, presentado como una pieza escultórica.",
    details: ["Luz cálida", "Acabado retro", "Acento decorativo"],
  },
  {
    id: "cupula-brass",
    name: "Cúpula Brass",
    category: "De mesa",
    image: "/images/_DER3666.jpg.jpeg",
    alt: "Lámpara de mesa con cúpula de latón y estructura negra",
    material: "Metal y latón",
    description: "Una silueta limpia que concentra la luz para acompañar lectura y sobremesa.",
    details: ["Lámpara de mesa", "Acabado metálico", "Luz dirigida"],
  },
  {
    id: "gota-minimal",
    name: "Gota Minimal",
    category: "Colgantes",
    image: "/images/_DER3647.jpg.jpeg",
    alt: "Conjunto de luminarias colgantes negras de silueta cónica",
    material: "Metal",
    description: "Volúmenes sencillos que aportan ritmo a una barra, una mesa o un pasillo.",
    details: ["Disponible en conjunto", "Silueta minimal", "Para techos y barras"],
  },
  {
    id: "bambu-orbital",
    name: "Bambú Orbital",
    category: "Colgantes",
    image: "/images/_DER3643.jpg.jpeg",
    alt: "Luminaria de fibras naturales con bombillo visible",
    material: "Bambú",
    description: "Fibras ligeras y luz cálida en una pieza de presencia natural.",
    details: ["Fibras naturales", "Bombillo visible", "Luz ambiental"],
  },
  {
    id: "estructura-luz",
    name: "Estructura Luz",
    category: "Colgantes",
    image: "/images/_DER3641.jpg.jpeg",
    alt: "Luminarias colgantes geométricas con bombillos de filamento",
    material: "Metal y vidrio",
    description: "Una estructura geométrica que convierte el bombillo en parte del diseño.",
    details: ["Geometría abierta", "Filamento a la vista", "Para espacios contemporáneos"],
  },
  {
    id: "arco-exterior",
    name: "Arco Exterior",
    category: "De pie",
    image: "/images/_DER3750.jpg.jpeg",
    alt: "Lámpara de pie arqueada junto a la entrada de Katauro",
    material: "Metal",
    description: "Una pieza de gran formato que acompaña rincones de descanso y lectura.",
    details: ["Lámpara de pie", "Silueta arqueada", "Pieza protagonista"],
  },
  {
    id: "luz-textil",
    name: "Luz Textil",
    category: "Apliques",
    image: "/images/_DER3683.jpg.jpeg",
    alt: "Luminaria de globo cálido con pantalla textil",
    material: "Textil y vidrio",
    description: "Una luz suave con textura, pensada para crear una atmósfera serena.",
    details: ["Pantalla textil", "Luz difusa", "Para dormitorio y recibidor"],
  },
  {
    id: "trama-calida",
    name: "Trama Cálida",
    category: "Decorativas",
    image: "/images/_DER3645.jpg.jpeg",
    alt: "Detalle de pantallas de fibras naturales tejidas",
    material: "Fibras naturales",
    description: "La fibra y la sombra toman protagonismo en esta pieza de carácter orgánico.",
    details: ["Textura natural", "Luz ambiental", "Hecha para destacar"],
  },
  {
    id: "diseño-esencial",
    name: "Diseño Esencial",
    category: "De mesa",
    image: "/images/_DER3657.jpg.jpeg",
    alt: "Detalle de una lámpara de mesa con interruptor de cadena",
    material: "Metal y vidrio",
    description: "Detalles funcionales y proporciones cuidadas para el uso diario.",
    details: ["Luz de apoyo", "Interruptor accesible", "Para mesas auxiliares"],
  },
  {
    id: "atelier-fibras",
    name: "Atelier de Fibras",
    category: "Apliques",
    image: "/images/_DER3649.jpg.jpeg",
    alt: "Exhibición de luminarias con pantallas de tela y globos",
    material: "Textil y metal",
    description: "Una combinación de texturas suaves y formas contemporáneas.",
    details: ["Acabado textil", "Estética contemporánea", "Luz confortable"],
  },
  {
    id: "linea-metal",
    name: "Línea Metal",
    category: "Colgantes",
    image: "/images/_DER3655.jpg.jpeg",
    alt: "Selección de luminarias colgantes metálicas",
    material: "Metal",
    description: "Una colección versátil de volúmenes metálicos para distintos ambientes.",
    details: ["Varios formatos", "Luz focal", "Combina con otros acabados"],
  },
];

const categoryQuery: Record<Exclude<Category, "Todas">, string> = {
  Colgantes: "Luminarias colgantes",
  "De mesa": "Luminarias de mesa",
  "De pie": "Luminarias de pie",
  Apliques: "Apliques",
  Decorativas: "Decorativas",
};

const whatsAppUrl = (message: string) =>
  "https://wa.me/5353789828?text=" + encodeURIComponent(message);

function Logo() {
  return (
    <a className="brand-mark" href="#inicio" aria-label="Katauro, volver al inicio">
      <span className="brand-name">katauro<sup>®</sup></span>
      <span className="brand-subtitle">LUMINARIAS</span>
    </a>
  );
}

function ProductCard({
  product,
  index,
  isFavorite,
  onFavorite,
  onOpen,
}: {
  product: Product;
  index: number;
  isFavorite: boolean;
  onFavorite: (id: string) => void;
  onOpen: (product: Product) => void;
}) {
  return (
    <motion.article
      className="product-card"
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.24, delay: Math.min(index * 0.025, 0.12), ease: "easeOut" }}
    >
      <div className="product-photo">
        <button className="product-image-button" onClick={() => onOpen(product)} aria-label={"Ver " + product.name}>
          <Image src={product.image} alt={product.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 31vw" />
        </button>
        <span className="product-category">{product.category}</span>
        <button
          className={"favorite-button" + (isFavorite ? " is-favorite" : "")}
          type="button"
          aria-label={isFavorite ? "Quitar " + product.name + " de favoritos" : "Guardar " + product.name + " en favoritos"}
          aria-pressed={isFavorite}
          onClick={() => onFavorite(product.id)}
        >
          <Heart size={20} weight={isFavorite ? "fill" : "regular"} />
        </button>
      </div>
      <div className="product-copy">
        <button className="product-name-button" onClick={() => onOpen(product)}>
          <span className="product-name">{product.name}</span>
          <span className="product-material">{product.material}</span>
        </button>
        <button className="product-cta" onClick={() => onOpen(product)}>
          Consultar <ArrowRight size={15} weight="bold" />
        </button>
      </div>
    </motion.article>
  );
}

export default function KatauroStore() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<Category>("Todas");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState("");

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("category");
    if (!query) return;
    const savedCategory = categories.find(
      (category) =>
        category !== "Todas" &&
        (categoryQuery[category as Exclude<Category, "Todas">] === query || category === query),
    );
    if (savedCategory) setActiveCategory(savedCategory);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (activeCategory === "Todas") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", categoryQuery[activeCategory]);
    }
    window.history.replaceState(null, "", url.toString());
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedProduct) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedProduct]);

  const visibleProducts = useMemo(
    () => products.filter((product) => activeCategory === "Todas" || product.category === activeCategory),
    [activeCategory],
  );

  const setCategory = (category: Category) => {
    setActiveCategory(category);
    setMenuOpen(false);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((favorite) => favorite !== id) : [...current, id],
    );
  };

  const openContact = (productName: string) => {
    window.open(
      whatsAppUrl("Hola, me interesa la luminaria " + productName + ". ¿Podrían compartir disponibilidad, medidas y precio?"),
      "_blank",
      "noopener,noreferrer",
    );
  };

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = contactMessage.trim();
    if (!message) return;
    setContactStatus("Abriendo WhatsApp con tu consulta…");
    window.open(whatsAppUrl("Hola, soy visitante de la web de Katauro. " + message), "_blank", "noopener,noreferrer");
    setContactMessage("");
  };

  const scrollToCatalog = () => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };
  const selectedProductVariant = selectedProduct ? productModelVariants[selectedProduct.id] : undefined;

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.24, ease: "easeOut" }}>
      <div className="site-shell">
        <header className="site-header">
          <div className="header-inner">
            <Logo />
            <nav className="desktop-nav" aria-label="Navegación principal">
              <a className="nav-link is-active" href="#inicio">Inicio</a>
              <a className="nav-link" href="#equipo">Nuestro equipo</a>
              <a className="nav-link" href="#catalogo">Luminarias</a>
              <a className="nav-link" href="#inspiracion">Blog</a>
            </nav>
            <a className="login-link" href="https://katauro.com/login/signin" target="_blank" rel="noreferrer">
              Iniciar sesión <ArrowUpRight size={14} weight="bold" />
            </a>
            <button
              className="mobile-menu-button"
              type="button"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} /> : <List size={22} />}
            </button>
          </div>
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                id="mobile-navigation"
                className="mobile-nav"
                aria-label="Navegación móvil"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <a href="#inicio" onClick={() => setMenuOpen(false)}>Inicio</a>
                <a href="#equipo" onClick={() => setMenuOpen(false)}>Nuestro equipo</a>
                <a href="#catalogo" onClick={() => setMenuOpen(false)}>Luminarias</a>
                <a href="#inspiracion" onClick={() => setMenuOpen(false)}>Blog</a>
                <a href="https://katauro.com/login/signin" target="_blank" rel="noreferrer">Iniciar sesión</a>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>
          <section className="hero-section" id="inicio">
            <div className="hero-copy">
              <motion.div
                className="hero-copy-inner"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, ease: "easeOut" }}
              >
                <p className="eyebrow"><span /> Diseño local · La Habana</p>
                <h1>Luz para<br /><em>vivir mejor.</em></h1>
                <p className="hero-description">
                  Luminarias que transforman tus espacios con diseño, calidez y personalidad.
                </p>
                <button className="primary-button" onClick={scrollToCatalog}>
                  Explorar luminarias <ArrowRight size={18} weight="bold" />
                </button>
                <div className="hero-values" aria-label="Lo que nos inspira">
                  <div><Leaf size={22} /><span>Diseño<br />con propósito</span></div>
                  <div><Cube size={22} /><span>Materiales<br />naturales</span></div>
                  <div><Sun size={22} /><span>Ambientes<br />únicos</span></div>
                </div>
              </motion.div>
            </div>

            <figure className="hero-banner">
              <Image
                className="hero-banner-photo"
                src="/images/_DER3609.jpg.jpeg"
                alt="Luminarias de fibras naturales, metal y tela encendidas con luz cálida en Katauro"
                fill
                priority
                sizes="(max-width: 820px) 100vw, 58vw"
              />
              <figcaption className="hero-banner-caption">
                <span className="hero-banner-label">Katauro · La Habana</span>
                <p>La luz tiene<br />su propia forma.</p>
                <span className="hero-banner-note">Diseño, texturas y calidez.</span>
              </figcaption>
            </figure>
          </section>

          <section className="catalog-section content-width" id="catalogo">
            <div className="catalog-heading">
              <div>
                <p className="eyebrow">Nuestras luminarias</p>
                <h2>Diseños que<br className="desktop-break" /> iluminan historias</h2>
              </div>
              <div className="catalog-heading-side">
                <div className="category-list" role="group" aria-label="Filtrar por categoría">
                  {categories.map((category) => (
                    <button
                      className={"filter-chip" + (activeCategory === category ? " is-active" : "")}
                      key={category}
                      type="button"
                      aria-pressed={activeCategory === category}
                      onClick={() => setCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {activeCategory !== "Todas" && (
              <div className="catalog-meta">
                <span className="catalog-count" aria-live="polite">
                  {visibleProducts.length} {visibleProducts.length === 1 ? "pieza" : "piezas"}
                </span>
                <button
                  className="clear-filters"
                  type="button"
                  onClick={() => setCategory("Todas")}
                >
                  Limpiar filtros <X size={13} />
                </button>
              </div>
            )}

            {visibleProducts.length > 0 ? (
              <motion.div className="product-grid" layout>
                <AnimatePresence mode="popLayout">
                  {visibleProducts.map((product, index) => (
                    <ProductCard
                      product={product}
                      index={index}
                      key={product.id}
                      isFavorite={favorites.includes(product.id)}
                      onFavorite={toggleFavorite}
                      onOpen={setSelectedProduct}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon"><Lightbulb size={24} /></div>
                <h3>No hay luminarias en esta categoría</h3>
                <p>Elige otra categoría o vuelve a ver toda la colección.</p>
                <button className="secondary-button" onClick={() => setCategory("Todas")}>
                  Ver toda la colección <ArrowRight size={15} />
                </button>
              </div>
            )}
          </section>

          <section className="studio-section content-width" id="equipo">
            <div className="studio-photo">
              <Image
                src="/images/_DER3743.jpg.jpeg"
                alt="Fachada del estudio y tienda de Katauro en La Habana"
                fill
                sizes="(max-width: 760px) 100vw, 48vw"
              />
              <span className="photo-note"><MapPin size={14} /> Miramar, La Habana</span>
            </div>
            <div className="studio-copy">
              <p className="eyebrow">Diseño hecho en Cuba</p>
              <h2>Del primer trazo<br />a la luz de tu espacio.</h2>
              <p>
                Somos un estudio cubano dedicado al diseño y fabricación de luminarias.
                Cuidamos la forma, los materiales y cada detalle para que la luz encuentre
                su lugar en tu casa.
              </p>
              <div className="studio-signals">
                <span><Check size={16} /> Diseño local</span>
                <span><Check size={16} /> Fabricación propia</span>
                <span><Check size={16} /> Asesoría cercana</span>
              </div>
              <a className="text-link" href="#contacto">Conoce el estudio <ArrowRight size={16} /></a>
            </div>
          </section>

          <section className="inspiration-section content-width" id="inspiracion">
            <div className="inspiration-copy">
              <p className="eyebrow">Ideas con luz</p>
              <h2>Una buena luz<br />cambia cómo se siente un lugar.</h2>
              <p>
                Combina luz ambiental, puntual y decorativa para crear espacios cálidos
                que se adaptan a tus momentos.
              </p>
              <button
                className="text-link"
                type="button"
                onClick={() => {
                  setCategory("Colgantes");
                  scrollToCatalog();
                }}
              >
                Explorar ideas para tu espacio <ArrowRight size={16} />
              </button>
            </div>
            <div className="inspiration-photo">
              <Image
                src="/images/_DER3683.jpg.jpeg"
                alt="Luz cálida y difusa atravesando una pantalla de textura suave"
                fill
                sizes="(max-width: 760px) 100vw, 55vw"
              />
              <span className="image-label">La luz, en su punto más cálido</span>
            </div>
          </section>

          <section className="contact-section" id="contacto">
            <div className="contact-inner content-width">
              <div className="contact-pitch">
                <p className="eyebrow">¿Buscas la luz ideal?</p>
                <h2>Hablemos de<br />tu espacio.</h2>
                <p>Cuéntanos qué tienes en mente. Te ayudamos a elegir la luminaria adecuada.</p>
                <form className="contact-form" onSubmit={submitContact}>
                  <label htmlFor="contact-message">Tu consulta</label>
                  <div className="contact-input-row">
                    <input
                      id="contact-message"
                      type="text"
                      placeholder="Quiero iluminar mi sala…"
                      value={contactMessage}
                      onChange={(event) => setContactMessage(event.target.value)}
                      required
                    />
                    <button type="submit" aria-label="Enviar consulta por WhatsApp">
                      <ArrowRight size={18} weight="bold" />
                    </button>
                  </div>
                  <p className="form-status" aria-live="polite">{contactStatus || "La consulta se abrirá en WhatsApp."}</p>
                </form>
              </div>
              <div className="contact-details">
                <div className="contact-detail">
                  <MapPin size={20} />
                  <span><strong>Visítanos</strong><small>Esq. 7ma y 18, Miramar, Playa<br />La Habana, Cuba</small></span>
                </div>
                <a className="contact-detail" href="tel:+5353789828">
                  <Phone size={20} />
                  <span><strong>Llámanos</strong><small>+53 53789828<br />Todos los días · 9:00 a. m. – 6:00 p. m.</small></span>
                </a>
                <a className="contact-detail" href="mailto:luminarias@katauro.com">
                  <Envelope size={20} />
                  <span><strong>Escríbenos</strong><small>luminarias@katauro.com</small></span>
                </a>
                <a
                  className="whatsapp-line"
                  href={whatsAppUrl("Hola, quisiera conocer más sobre las luminarias de Katauro.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsappLogo size={20} weight="fill" /> Abrir WhatsApp <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-inner content-width">
            <div className="footer-brand">
              <Logo />
              <p>Ideas con luz.<br />Diseño y fabricación en Cuba.</p>
            </div>
            <div className="footer-links">
              <a href="#catalogo">Luminarias</a>
              <a href="#equipo">Nuestro equipo</a>
              <a href="#inspiracion">Ideas con luz</a>
              <a href="https://katauro.com/login/signin" target="_blank" rel="noreferrer">Acceso de clientes</a>
            </div>
            <a className="social-link" href="https://www.instagram.com/katauro/" target="_blank" rel="noreferrer" aria-label="Katauro en Instagram">
              <InstagramLogo size={19} />
            </a>
            <p className="copyright">© 2026 Katauro. Todos los derechos reservados.</p>
          </div>
        </footer>

        <a
          className="floating-whatsapp"
          href={whatsAppUrl("Hola, quisiera recibir asesoría para elegir una luminaria.")}
          target="_blank"
          rel="noreferrer"
          aria-label="Consultar a Katauro por WhatsApp"
        >
          <WhatsappLogo size={22} weight="fill" />
          <span>¿Te ayudamos?</span>
        </a>

        <AnimatePresence>
          {selectedProduct && (
            <motion.div
              className="dialog-backdrop"
              role="presentation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setSelectedProduct(null);
              }}
            >
              <motion.section
                className="product-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="product-dialog-title"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.99 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
              >
                <button className="dialog-close" type="button" aria-label="Cerrar detalle" onClick={() => setSelectedProduct(null)}>
                  <X size={20} />
                </button>
                <div className="dialog-photo">
                  {selectedProductVariant ? (
                    <>
                      <div className="dialog-model">
                        <LampScene
                          finish="natural"
                          autoRotate={!prefersReducedMotion}
                          variant={selectedProductVariant}
                        />
                      </div>
                      <span className="dialog-model-label">Vista 3D · Arrastra para girar</span>
                    </>
                  ) : (
                    <Image src={selectedProduct.image} alt={selectedProduct.alt} fill sizes="(max-width: 760px) 90vw, 42vw" />
                  )}
                  <span className="product-category">{selectedProduct.category}</span>
                </div>
                <div className="dialog-copy">
                  <p className="eyebrow">{selectedProduct.material}</p>
                  <h2 id="product-dialog-title">{selectedProduct.name}</h2>
                  <p>{selectedProduct.description}</p>
                  <ul>
                    {selectedProduct.details.map((detail) => <li key={detail}><Check size={15} /> {detail}</li>)}
                  </ul>
                  <p className="availability-note">Consulta disponibilidad, medidas y opciones de acabado.</p>
                  <button className="primary-button dialog-cta" onClick={() => openContact(selectedProduct.name)}>
                    <WhatsappLogo size={18} weight="fill" /> Consultar por WhatsApp <ArrowUpRight size={15} />
                  </button>
                </div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
