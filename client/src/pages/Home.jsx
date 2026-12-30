import { Link } from "react-router-dom";

const PHOTO = "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=75";

const features = [
  {
    title: "Pick by numbers",
    text: "Filter the menu by calories, protein and diet. Every dish shows what's in it.",
  },
  {
    title: "Order as a group",
    text: "Start a group, let friends add their own dishes, and watch one shared total.",
  },
  {
    title: "Get problems fixed",
    text: "Something wrong with an order? Send a complaint and follow its status.",
  },
];

function Home() {
  return (
    <main className="min-h-screen bg-cream text-midnight">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:gap-16 md:px-10 md:py-20">
        <div>
          <h1 className="font-heading text-5xl leading-[1.1] lg:text-6xl">Eat well. Know what's in it.</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Choose meals by calories, protein and diet, for yourself or with friends in one order.
          </p>
          <Link
            to="/menu"
            className="mt-8 inline-block rounded-lg bg-midnight px-8 py-3 font-semibold text-cream transition hover:bg-gold hover:text-midnight focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            See the menu
          </Link>
        </div>

        <img
          src={`${PHOTO}&w=1200&h=1000`}
          srcSet={`${PHOTO}&w=600&h=500 600w, ${PHOTO}&w=1200&h=1000 1200w`}
          sizes="(min-width: 768px) 50vw, 100vw"
          width="1200"
          height="1000"
          alt="A table with a grilled chicken salad, wings, and chips with a dip"
          className="h-auto w-full rounded-2xl"
        />
      </section>

      <section className="bg-midnight text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3 md:gap-12 md:px-10 md:py-20">
          {features.map(({ title, text }) => (
            <div key={title}>
              <h2 className="font-heading text-2xl text-gold">{title}</h2>
              <p className="mt-3 max-w-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
