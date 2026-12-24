const Hero = () => {
  return (
    <div className="h-auto w-full bg-n-1 pt-20 pb-20 flex items-center flex-col gap-6">
      <div className="text-[45px] text-n-6 font-semibold tracking-wide">Adult Learning Center</div>
      <div className="leading-relaxed text-lg w-[80vw] h-4/5 border-4 border-n-12 p-8 font-extralight rounded-lg">
        The Adult Learning Center offers two programs for adult learners: ESOL (English for Speakers of Other Languages) for English Language Learners and High School Equivalency courses for those seeking a high school equivalency credential. We help students learn the skills needed to achieve educational, employment, and professional goals. Our free courses include instruction in digital literacy, career exploration, workforce preparation, and professional development, math and science concepts, civics, critical reading and writing, and evidence-based instructional practices. We also offer individualized college and career advising for all students. In general, we provide students the academic and life skills needed to thrive in future endeavors.
      </div>
      <div className="w-[80vw] h-4/5 flex flex-row">
        <div className="leading-loose text-lg w-1/2 h-4/5 border-4 border-n-8 p-8 font-semibold rounded-lg">
          Classes are free. To participate you must:
          < br/>
          - Be a resident of Massachusetts
          < br/>
          - Be 16 years of age or older
          < br/>
          - If under 18, an official withdrawal from your school is needed
        </div>
      </div>
    </div>
  );
};

export default Hero;