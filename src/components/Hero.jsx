import homebg from "../assets/homebg.png";

const Hero = () => {
  return (
    <div className="h-auto w-full bg-n-1 border-t-8 border-n-8 pt-35 pb-20 flex items-center flex-col gap-6 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${homebg})` }}>
      <div className="text-[50px] tracking-tight text-shadow-xs text-shadow-n-6/50 text-n-6 font-semibold tracking-wide">Adult Learning Center</div>
      <div className="leading-relaxed bg-n-1 shadow-sm text-lg w-[80vw] h-4/5 border-2 border-n-12 p-8 font-extralight rounded-lg">
        The Adult Learning Center offers two programs for adult learners: ESOL (English for Speakers of Other Languages) for English Language Learners and High School Equivalency courses for those seeking a high school equivalency credential. We help students learn the skills needed to achieve educational, employment, and professional goals. Our free courses include instruction in digital literacy, career exploration, workforce preparation, and professional development, math and science concepts, civics, critical reading and writing, and evidence-based instructional practices. We also offer individualized college and career advising for all students. In general, we provide students the academic and life skills needed to thrive in future endeavors.
      </div>
      <div className="w-[80vw] h-4/5 flex flex-row">
        <div className="leading-loose bg-n-1 shadow-sm text-lg w-1/2 h-4/5 border-2 border-n-8 p-8 font-semibold rounded-lg">
          Classes are free. To participate you must:
          < br/>
          - Be a resident of Massachusetts
          < br/>
          - Be 16 years of age or older
          < br/>
          - If under 18, an official withdrawal from your school is needed
        </div>
      </div>
      <div className="absolute top-40 left-[-60px] w-48 h-48 rounded-full bg-blue-200/20 blur-3xl" />
    </div>
  );
};

export default Hero;