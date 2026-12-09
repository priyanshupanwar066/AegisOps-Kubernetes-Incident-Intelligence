import SectionTitle from '../components/common/SectionTitle';
import useDocumentTitle from '../hooks/useDocumentTitle';

const AboutPage = () => {
  useDocumentTitle('About');

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-black/5 bg-white p-7 shadow-sm sm:p-10">
        <SectionTitle
          title="About Cartix"
          description="Cartix makes everyday shopping simple, convenient, and dependable."
        />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[1.5rem] bg-[#1F1F1F] p-7 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#F8CB45]">Our application</p>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">Everyday essentials, all in one place.</h2>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Cartix is an online shopping application built to help people discover groceries and everyday
              essentials, find trusted brands, and manage their shopping from cart to delivery.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#54B226]/20 bg-[#54B226]/5 p-7">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#3d8318]">The developer</p>
            <h2 className="mt-3 text-2xl font-extrabold text-[#1F1F1F]">Priyanshu</h2>
            <p className="mt-2 text-sm leading-6 text-[#1F1F1F]/60">Creator of Cartix</p>
            <div className="mt-6 space-y-3">
              <a
                href="mailto:priyanshupanwar841@gmail.com"
                className="block rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#1F1F1F] transition hover:text-[#3d8318]"
              >
                Email: priyanshupanwar841@gmail.com
              </a>
              <a
                href="tel:7078041562"
                className="block rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#1F1F1F] transition hover:text-[#3d8318]"
              >
                Phone: 7078041562
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
