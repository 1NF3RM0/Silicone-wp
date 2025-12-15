import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
};

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">Our Latest Insights</h1>
      <div className="max-w-3xl mx-auto space-y-12">
        <article className="bg-gray-800 p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-light-primary-text dark:text-dark-primary-text">The Future of AI in Software Development</h2>
<p className="text-light-subtle-text dark:text-dark-subtle-text leading-relaxed">
            Artificial intelligence is rapidly transforming the landscape of software development. From automated code generation to intelligent testing, AI tools are empowering developers to build more efficient and robust applications. This article explores the key trends and future predictions for AI's role in the software industry. We delve into how AI can accelerate development cycles, improve code quality, and enable new paradigms of innovation.
          </p>
          <a href="#" className="mt-6 inline-block text-blue-400 hover:text-blue-300 font-medium">Read More &rarr;</a>
        </article>

        <article className="bg-gray-800 p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-light-primary-text dark:text-dark-primary-text">Human Insight. AI Acceleration. Our Philosophy.</h2>
          <p className="text-gray-400 text-sm mb-4">
            By Jane Smith | October 19, 2025
          </p>
          <p className="text-light-subtle-text dark:text-dark-subtle-text leading-relaxed">
            At Silicone Innovations, we believe in a symbiotic relationship between human expertise and AI capabilities. Our unique approach combines the architectural oversight, security, and quality assurance of expert engineers with the speed and efficiency of AI acceleration. Discover how this philosophy drives our projects and delivers unparalleled value to our clients.
          </p>
          <a href="#" className="mt-6 inline-block text-blue-400 hover:text-blue-300 font-medium">Read More &rarr;</a>
        </article>

        <article className="bg-gray-800 p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-light-primary-text dark:text-dark-primary-text">Navigating the Complexities of Enterprise Software</h2>
          <p className="text-gray-400 text-sm mb-4">
            By Robert Johnson | October 12, 2025
          </p>
          <p className="text-light-subtle-text dark:text-dark-subtle-text leading-relaxed">
            Enterprise software development comes with its own set of challenges, from integrating disparate systems to ensuring scalability and security. This post shares our strategies for tackling these complexities, leveraging both proven methodologies and innovative AI-driven solutions to deliver robust and future-proof enterprise applications.
          </p>
          <a href="#" className="mt-6 inline-block text-blue-400 hover:text-blue-300 font-medium">Read More &rarr;</a>
        </article>
      </div>
    </div>
  );
}