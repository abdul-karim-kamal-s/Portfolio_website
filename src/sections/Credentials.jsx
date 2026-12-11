const Credentials = () => {
  const certificateCategories = [
    {
      title: "Infosys Springboard",
      certificates: [
        {
          title: "Basics of Python",
          src: "/assets/certificates/infosys-python-basics.pdf",
          preview: "/assets/certificates/previews/infosys-python-basics.jpg",
        },
        {
          title: "TechA Python Developer Certification",
          src: "/assets/certificates/infosys-techa-python.pdf",
          preview: "/assets/certificates/previews/infosys-techa-python.jpg",
        },
        {
          title: "Data Structures and Algorithms using Java",
          src: "/assets/certificates/infosys-data-structures.pdf",
          preview: "/assets/certificates/previews/infosys-data-structures.jpg",
        },
        {
          title: "Programming using Java",
          src: "/assets/certificates/infosys-programming-java.pdf",
          preview: "/assets/certificates/previews/infosys-programming-java.jpg",
        },
        {
          title: "Programming in C++ Course",
          src: "/assets/certificates/infosys-cpp-course.pdf",
          preview: "/assets/certificates/previews/infosys-cpp-course.jpg",
        },
      ],
    },
    {
      title: "NPTEL Online Certifications",
      certificates: [
        {
          title: "Stress Management",
          src: "/assets/certificates/stress-management.pdf",
          preview: "/assets/certificates/previews/stress-management.jpg",
        },
        {
          title: "Enhancing Soft Skills and Personality",
          src: "/assets/certificates/enhancing-soft-skills-and-personality.pdf",
          preview: "/assets/certificates/previews/enhancing-soft-skills-and-personality.jpg",
        },
        {
          title: "Organizational Behaviour",
          src: "/assets/certificates/organizational-behaviour.pdf",
          preview: "/assets/certificates/previews/organizational-behaviour.jpg",
        },
        {
          title: "NPTEL Mechanical Engineering Certification",
          src: "/assets/certificates/NOC26ME141S1184204004.pdf",
          preview: "/assets/certificates/previews/NOC26ME141S1184204004_page-0001.jpg",
        },
      ],
    },
    {
      title: "Technical & Skill Development",
      certificates: [
        {
          title: "Nestlé E-learning | Resilience",
          src: "/assets/certificates/nestle-resilience-course.pdf",
          preview: "/assets/certificates/previews/nestle-resilience-course.jpg",
        },
        {
          title: "Generative AI Mastermind",
          src: "/assets/certificates/outskill-course.pdf",
          preview: "/assets/certificates/previews/outskill-course.jpg",
        },
        {
          title: "Cybersecurity Course",
          details: "Cisco · 2024",
          src: "/assets/certificates/cisso-cyber-security.pdf",
          preview: "/assets/certificates/previews/cisso-cyber-security.jpg",
        },
        {
          title: "UiPath Automation Explorer for Students",
          src: "/assets/certificates/skillathon-course.pdf",
          preview: "/assets/certificates/previews/skillathon-course.jpg",
        },
        {
          title: "Junior Robot Operator and Programmer",
          src: "/assets/certificates/junior-robot-operator-programmer.pdf",
          preview: "/assets/certificates/previews/junior-robot-operator-programmer.jpg",
        },
        {
          title: "MySQL DBMS",
          src: "/assets/certificates/dbms-online-course.pdf",
          preview: "/assets/certificates/previews/dbms-online-course.jpg",
        },
        {
          title: "Solid Edge Associate Level CAD Certification",
          src: "/assets/certificates/solid-edge-associate-cad.pdf",
          preview: "/assets/certificates/previews/solid-edge-associate-cad.jpg",
        },
        {
          title: "National IPR Training Program",
          src: "/assets/certificates/national-ipr-training-program.pdf",
          preview: "/assets/certificates/previews/national-ipr-training-program.jpg",
        },
      ],
    },
    {
      title: "Other Certificates",
      certificates: [
        {
          title: "Google Quiz Competition",
          src: "/assets/certificates/google-quiz-competition.pdf",
          preview: "/assets/certificates/previews/google-quiz-competition.jpg",
        },
        {
          title: "Narcotics: Say No to Drugs Certificate",
          src: "/assets/certificates/narcotics-say-no-to-drugs.pdf",
          preview: "/assets/certificates/previews/narcotics-say-no-to-drugs.jpg",
        },
        {
          title: "ICAT Participation Certificate",
          src: "/assets/certificates/icat-participation.pdf",
          preview: "/assets/certificates/previews/icat-participation.jpg",
        },
        {
          title: "RBI Quiz Certificate",
          src: "/assets/certificates/rbi-quiz.pdf",
          preview: "/assets/certificates/previews/rbi-quiz.jpg",
        },
        {
          title: "AI Impact Certificate",
          src: "/assets/certificates/ai-impact-intel.pdf",
          preview: "/assets/certificates/previews/ai-impact-intel.jpg",
        },
        {
          title: "Yoga Induction Program",
          src: "/assets/certificates/yoga-induction-program.pdf",
          preview: "/assets/certificates/previews/yoga-induction-program.jpg",
        },
        {
          title: "Tiranga Pledge Certificate",
          src: "/assets/certificates/tiranga-pledge.pdf",
          preview: "/assets/certificates/previews/tiranga-pledge.jpg",
        },
        {
          title: "Indian Democracy Quiz Certificate",
          src: "/assets/certificates/indian-democracy-quiz.pdf",
          preview: "/assets/certificates/previews/indian-democracy-quiz.jpg",
        },
        {
          title: "Tobacco Pledge Certificate",
          src: "/assets/certificates/Tobacco Pledge.pdf",
          preview: "/assets/certificates/previews/Tobacco Pledge.jpeg",
        },
        {
          title: "FundMyCrazy Certificate",
          src: "/assets/certificates/FundMyCrazy-Certificate-Abdul-Karim-Kamal-S.pdf",
          preview: "/assets/certificates/previews/FundMyCrazy-Certificate-Abdul-Karim-Kamal-S.png",
        },
      ],
    },
  ];
  const displayedCertificateCategories = [
    certificateCategories[2],
    certificateCategories[0],
    certificateCategories[1],
    certificateCategories[3],
  ];

  const achievements = [
    {
      src: "/assets/projects/isnee-motorsports-certificate.pdf",
      title: "ISNEE Motorsports Certificate",
      preview: "/assets/certificates/previews/isnee-motorsports-certificate.jpg",
    },
    {
      src: "/assets/projects/tnkc-certificate.pdf",
      title: "TNKC Certificate",
      preview: "/assets/certificates/previews/tnkc-certificate.jpg",
    },
  ];

  const internships = [
    {
      src: "/assets/projects/ashok-leyland-internship.jpg",
      title: "Ashok Leyland Internship Certificate",
      type: "image",
    },
    {
      src: "/assets/projects/maruti-suzuki-internship.jpg",
      title: "Maruti Suzuki Internship Certificate",
      type: "image",
    },
    {
      src: "/assets/projects/kannan-tools-and-dies-internship.jpg",
      title: "Kannan Tools and Dies Internship Certificate",
      type: "image",
    },
    {
      src: "/assets/projects/ottajees-engineering-internship.jpg",
      title: "Ottajees Engineering Internship Certificate",
      type: "image",
    },
    {
      src: "/assets/projects/titan-company-internship.jpg",
      title: "Titan Company Internship Certificate",
      type: "image",
    },
  ];

  // Reusable grid layout for the sections
  const renderImageGrid = (title, images) => {
    const isAchievements = title === "Achievements";

    return (
      <div className={isAchievements ? "my-2 py-0" : "mb-20"}>
        <h2
          className={`text-sky-200 font-bold text-3xl text-center ${
            isAchievements ? "mb-3" : "mb-10"
          } tracking-wide`}
        >
          {title}
        </h2>
        <div
          className="mx-auto grid max-w-7xl grid-cols-1 items-start justify-items-center gap-4 px-3 sm:grid-cols-2"
        >
          {images.map((item, index) => {
            const achievement =
              typeof item === "string"
                ? { src: item, title: `${title} document ${index + 1}`, type: "image" }
                : item;

            return (
              <a
                key={achievement.src}
                href={achievement.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${achievement.title}`}
                className="block w-full overflow-hidden rounded-xl bg-black-200 group"
              >
                <div
                  className={`w-full overflow-hidden ${
                    title === "Internship Experience" ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={achievement.preview ?? achievement.src}
                    alt={achievement.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-[1.02]"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    );
  };

  const renderCertificateGrid = (certificates) => (
    <div className="mx-auto grid max-w-7xl grid-cols-1 items-start justify-items-center gap-4 px-3 sm:grid-cols-2">
      {certificates.map((certificate) => (
        <a
          key={certificate.src}
          href={certificate.src}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${certificate.title} certificate PDF`}
          className="block w-full overflow-hidden rounded-xl bg-black-200 group"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <img
              src={certificate.preview}
              alt={certificate.title}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-[1.02]"
            />
          </div>
        </a>
      ))}
    </div>
  );

  return (
    <section className="w-full py-20 scroll-mt-20 sm:scroll-mt-24" id="credentials">
      <div className="mb-20">
        <h2 className="text-sky-200 font-bold text-3xl text-center mb-10 tracking-wide">
          Certifications
        </h2>
        {displayedCertificateCategories.map((category) => (
          <div className="mb-16" key={category.title}>
            <h3 className="mb-8 px-4 text-center text-2xl font-bold tracking-wide text-sky-200 sm:text-3xl">
              {category.title}
            </h3>
            {renderCertificateGrid(category.certificates)}
          </div>
        ))}
      </div>
      {renderImageGrid("Achievements", achievements)}
      {renderImageGrid("Internship Experience", internships)}
    </section>
  );
};

export default Credentials;