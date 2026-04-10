export default function AboutPage() {
  return (
    <main className="flex-1 w-full bg-base-100 relative z-0">
      {/* DaisyUI Hero Section */}
      <div className="hero min-h-[60vh] bg-primary text-brand-content overflow-hidden relative">
        <div className="hero-overlay bg-black/10"></div>
        <div className="hero-content text-center text-neutral-content z-10 w-full max-w-4xl py-20">
          <div className="max-w-3xl">
            <h1 className="mb-5 text-6xl md:text-7xl font-black text-white tracking-tight drop-shadow-sm">
              PRINTOS
            </h1>
            <p className="mb-8 text-2xl md:text-3xl font-medium text-white/95">
              Digital Printing & Personalised Gifting
            </p>
            <div className="badge badge-neutral badge-lg p-4 font-bold uppercase tracking-widest text-xs">
              Thiruvananthapuram, Kerala • Est. 1995
            </div>
          </div>
        </div>
      </div>

      {/* Quote Section */}
      <div className="bg-base-200 py-16 px-6 lg:px-12 border-b border-base-300">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-3xl md:text-4xl font-serif italic text-base-content/80 leading-relaxed px-4">
            “Some businesses are built for profit. Ours was built from purpose,
            passion, and the quiet courage to begin again.”
          </p>
        </div>
      </div>

      {/* Story & Who We Are Section */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="prose prose-lg max-w-none text-base-content">
            <h2 className="text-4xl font-black tracking-tight mb-6">
              Who We Are
            </h2>
            <p className="mb-6">
              Printos is a premier digital printing and personalised gifting
              company based in Thiruvananthapuram, Kerala. With three decades of
              experience in the printing industry, we deliver creative,
              high-quality print solutions for individuals, businesses, and
              institutions across India and internationally.
            </p>
            <p className="mb-16">
              From custom T-shirts and corporate gifts to banners, logo design,
              and crystal work — if it can be printed or personalised, we do it
              well.
            </p>

            <h2 className="text-4xl font-black tracking-tight mb-8">
              Our Story
            </h2>

            {/* DaisyUI Timeline */}
            <ul className="timeline timeline-vertical timeline-snap-icon max-md:timeline-compact">
              <li>
                <div className="timeline-middle">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-5 w-5 text-brand"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="timeline-start md:text-end mb-10 w-full">
                  <time className="font-mono italic">1995</time>
                  <div className="text-lg font-black mt-1">
                    Origins in Muscat
                  </div>
                  <p className="text-base-content/70 mt-2">
                    Printos was born from a belief that quality work always
                    finds its audience. Our journey began in Ruwi, Muscat — one
                    of Oman’s most prominent commercial hubs. Over more than two
                    decades, we earned the trust of corporate clients and
                    government institutions across the Gulf, building a
                    reputation grounded in precision and reliability.
                  </p>
                </div>
                <hr className="bg-brand" />
              </li>
              <li>
                <hr className="bg-brand" />
                <div className="timeline-middle">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-5 w-5 text-brand"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="timeline-end mb-10 w-full">
                  <time className="font-mono italic">2022</time>
                  <div className="text-lg font-black mt-1">
                    A New Chapter in Kerala
                  </div>
                  <p className="text-base-content/70 mt-2">
                    We came home to Thiruvananthapuram and launched Printos,
                    bringing everything we had learned into a fresh chapter, in
                    a new city, with the same unwavering standards.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="card bg-base-200 shadow-xl border border-base-300 sticky top-32">
            <div className="card-body items-center text-center p-12">
              <div className="w-20 h-20 bg-base-100 rounded-full flex items-center justify-center shadow-sm border border-base-200 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-brand"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="card-title text-3xl font-black mb-2">
                Headquarters
              </h3>
              <p className="text-base-content/70 text-lg">
                Annas Arcade, MG Road, Spencer Junction
                <br />
                Thiruvananthapuram, Kerala
              </p>

              {/* DaisyUI Stats */}
              <div className="stats shadow mt-8 bg-base-100">
                <div className="stat">
                  <div className="stat-title">Serving</div>
                  <div className="stat-value text-brand">500+</div>
                  <div className="stat-desc">Clients across India & Beyond</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 lg:px-12 bg-neutral text-neutral-content">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
              Printing & Gifting Services
            </h2>
            <p className="text-xl text-neutral-content/80 leading-relaxed">
              We offer a full range of digital printing and personalised gifting
              services tailored to every need and budget in Thiruvananthapuram.
            </p>
          </div>

          {/* DaisyUI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Digital Printing",
                desc: "High-resolution banners, brochures, certificates, posters, and more.",
              },
              {
                title: "Apparel Printing",
                desc: "Screen printing, digital transfer, and embroidery for individuals, teams, and corporates.",
              },
              {
                title: "Logo Design",
                desc: "Clean, memorable brand identities built to last.",
              },
              {
                title: "Corporate Gifting",
                desc: "Branded gifts curated to make the right impression on clients and employees.",
              },
              {
                title: "Personalised Merchandise",
                desc: "Custom mugs, frames, photo books, medals, trophies, and more.",
              },
              {
                title: "Crystal & Epoxy Work",
                desc: "Premium specialty pieces crafted with care and precision.",
              },
            ].map((service, i) => (
              <div
                key={i}
                className="card bg-neutral-focus border border-neutral-content/10 hover:border-brand/50 hover:shadow-2xl transition-all duration-300"
              >
                <div className="card-body">
                  <h3 className="card-title text-xl font-bold">
                    {service.title}
                  </h3>
                  <p className="text-neutral-content/70">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients & Why Choose Us Section */}
      <section className="py-24 px-6 lg:px-12 bg-base-200">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-black tracking-tight mb-6 text-base-content">
              Trusted By Leading Brands
            </h2>
            <p className="text-lg text-base-content/70 mb-10 leading-relaxed">
              Over the years, Printos has had the privilege of working with some
              of India’s most respected organisations across banking,
              technology, media, and education.
            </p>

            {/* DaisyUI Badges */}
            <div className="flex flex-wrap gap-2 mb-10">
              {[
                "SBI",
                "TCS",
                "Infosys",
                "Asianet",
                "Kerala 1 Bank",
                "Kairali",
                "Flavour Asia",
                "UST",
                "NPIM",
                "Mar Ivanios College",
                "Asian College of Engineering",
              ].map((client, i) => (
                <div
                  key={i}
                  className="badge badge-lg badge-outline py-4 px-5 font-bold hover:bg-brand hover:border-brand hover:text-white transition-colors cursor-default"
                >
                  {client}
                </div>
              ))}
            </div>

            <div className="alert alert-info bg-base-100 border-base-300 shadow-sm text-base-content">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="stroke-info shrink-0 w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              <span>
                These relationships are built on consistent delivery, honest
                communication, and work that meets the highest standards — every
                single time.
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-black tracking-tight text-base-content mb-10">
              Why Choose Printos?
            </h2>

            {/* DaisyUI Accordion/Collapse variant conceptually, or just stylized text. Lets use collapse */}
            <div className="space-y-4">
              {[
                {
                  title: "Quality",
                  desc: "Every order, regardless of size, receives the same precision and care.",
                },
                {
                  title: "Reliability",
                  desc: "We respect deadlines. When we commit, we deliver.",
                },
                {
                  title: "Innovation",
                  desc: "We stay current with design trends and technology so our clients always receive fresh, relevant work.",
                },
                {
                  title: "Professionalism",
                  desc: "From first enquiry to final delivery, every interaction is handled with clarity and respect.",
                },
              ].map((reason, i) => (
                <div
                  key={i}
                  className="collapse collapse-arrow bg-base-100 border border-base-300 shadow-sm"
                >
                  <input
                    type="radio"
                    name="my-accordion-2"
                    defaultChecked={i === 0}
                  />
                  <div className="collapse-title text-xl font-bold flex items-center gap-4">
                    <span className="text-brand opacity-60 font-black">
                      0{i + 1}
                    </span>
                    {reason.title}
                  </div>
                  <div className="collapse-content text-base-content/70">
                    <p>{reason.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Note Section */}
      <section className="py-32 px-6 lg:px-12 bg-base-100 border-t border-base-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black tracking-tight text-base-content mb-10">
            A Note From Us
          </h2>
          <p className="text-2xl text-base-content/80 mb-8 leading-relaxed font-medium">
            Thirty years in, one thing has never changed — the care we bring to
            every piece of work that leaves our hands.
          </p>
          <p className="text-xl text-base-content/70 mb-16 leading-relaxed">
            Whether you are a first-time customer or a long-standing partner,
            our promise is simple: quality you can see, service you can rely on,
            and work that is genuinely worth it. We would be glad to work with
            you.
          </p>

          <div className="flex flex-col items-center justify-center gap-4">
            {/* DaisyUI Avatar */}
            <div className="avatar avatar-placeholder">
              <div className="bg-neutral text-neutral-content w-24 rounded-full">
                <span className="text-3xl">SF</span>
              </div>
            </div>
            <div>
              <h4 className="text-2xl font-black text-base-content">
                Shafana Feroz
              </h4>
              <div className="badge badge-brand badge-outline mt-2 font-bold uppercase tracking-widest text-xs p-3">
                Founder, Printos
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
