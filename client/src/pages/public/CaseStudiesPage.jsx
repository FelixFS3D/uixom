import CaseStudy from '../../components/home/CaseStudy';

const CaseStudiesPage = () => (
  <>
    <div className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-8 md:pt-28">
      <p className="eyebrow mb-6">Selected work</p>
      <h1 className="max-w-3xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">
        Built for real businesses, <em>from the ground up.</em>
      </h1>
    </div>
    <CaseStudy />
  </>
);

export default CaseStudiesPage;
