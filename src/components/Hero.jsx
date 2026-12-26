import homebg from "../assets/homebg.png";

const Hero = () => {
  return (
    <div className="h-auto w-full bg-n-1 border-t-8 border-n-8 pt-30 pb-20 flex items-center flex-col gap-6 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${homebg})` }}>
      <div className="text-[50px] tracking-tight text-shadow-xs text-shadow-n-6/50 text-n-6 font-medium tracking-wide">Adult Learning Center</div>
      <div className="leading-relaxed bg-n-1 shadow-sm text-lg w-[80vw] h-4/5 border-2 border-n-12 p-8 font-extralight rounded-lg">
        The Adult Learning Center offers two programs for adult learners: ESOL (English for Speakers of Other Languages) for English Language Learners and High School Equivalency courses for those seeking a high school equivalency credential. We help students learn the skills needed to achieve educational, employment, and professional goals. Our free courses include instruction in digital literacy, career exploration, workforce preparation, and professional development, math and science concepts, civics, critical reading and writing, and evidence-based instructional practices. We also offer individualized college and career advising for all students. In general, we provide students the academic and life skills needed to thrive in future endeavors.
      </div>
      <div className="w-[80vw] h-4/5 flex flex-row">
        <div className="leading-loose bg-n-1 shadow-sm text-lg w-1/2 h-4/5 border-2 border-n-8 p-8 rounded-lg">
          <span className="font-bold text-xl">Classes are free. To participate you must:</span>
          <ul className="list-[circle] list-outside">
            <li>Be a resident of Massachusetts</li>
            <li>Be 16 years of age or older</li>
            <li>If under 18, an official withdrawal from your school is needed</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Hero;