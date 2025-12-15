import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
};

const roles = [
  {
    title: "Frontend Engineer",
    description:
      "You will be responsible for building beautiful and responsive user interfaces using the latest web technologies.",
  },
  {
    title: "Backend Engineer",
    description:
      "You will be responsible for designing, building, and maintaining the server-side logic of our applications.",
  },
  {
    title: "DevOps Engineer",
    description:
      "You will be responsible for our infrastructure, CI/CD pipelines, and ensuring the reliability and scalability of our systems.",
  },
  {
    title: "AI Engineer",
    description:
      "You will be responsible for developing and integrating AI models into our applications to create intelligent and innovative features.",
  },
];

export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">
        Join Our Team
      </h1>
      <div className="space-y-12">
        <section>
          <h2 className="text-3xl font-bold mb-4">Open Roles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {roles.map((role) => (
              <div key={role.title} className="border rounded-lg p-6 shadow-lg">
                <h3 className="text-2xl font-bold mb-2">{role.title}</h3>
                <p className="text-gray-600">{role.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-3xl font-bold mb-4">
            Our Application Process
          </h2>
          <p className="text-lg text-gray-600">
            We believe in a portfolio-first approach to hiring. We want to see
            what you can do, so we encourage you to share your GitHub profile,
            personal projects, or any other work you're proud of. Our process
            typically involves a short coding challenge to assess your
            technical skills, followed by a series of interviews with our
            team.
          </p>
        </section>
        <section>
          <h2 className="text-3xl font-bold mb-4">Mentorship and Growth</h2>
          <p className="text-lg text-gray-600">
            We are committed to helping our team members grow and develop their
            skills. We provide a supportive environment with regular
            mentorship opportunities from senior engineers. We also encourage
            continuous learning and provide resources for attending
            conferences, taking courses, and exploring new technologies.
          </p>
        </section>
        <section>
          <h2 className="text-3xl font-bold mb-4">Our Values</h2>
          <ul className="list-disc list-inside text-lg text-gray-600 space-y-2">
            <li>
              <strong>Innovation:</strong> We are passionate about pushing the
              boundaries of technology and creating innovative solutions.
            </li>
            <li>
              <strong>Collaboration:</strong> We believe that the best ideas
              come from working together and sharing knowledge.
            </li>
            <li>
              <strong>Quality:</strong> We are committed to building
              high-quality software that is reliable, scalable, and easy to
              maintain.
            </li>
            <li>
              <strong>Integrity:</strong> We believe in being honest,
              transparent, and accountable in everything we do.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-3xl font-bold mb-4">
            Diversity and Accessibility
          </h2>
          <p className="text-lg text-gray-600">
            We are an equal opportunity employer and value diversity at our
            company. We do not discriminate on the basis of race, religion,
            color, national origin, gender, sexual orientation, age, marital
            status, veteran status, or disability status. We are also

            committed to making our products and services accessible to
            everyone, and we are constantly working to improve the user
            experience for all.
          </p>
        </section>
      </div>
    </div>
  );
}
