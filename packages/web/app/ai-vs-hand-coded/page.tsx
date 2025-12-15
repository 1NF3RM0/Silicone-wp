import React from 'react';

const AiVsHandCodedPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-light-primary-background dark:bg-dark-primary-background text-light-primary-text dark:text-dark-primary-text py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-center text-light-accent-blue dark:text-dark-accent-blue mb-12">
          AI Acceleration vs. Human Insight: The Silicone Innovations Approach
        </h1>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold text-light-primary-text dark:text-dark-primary-text mb-6">The Modern Software Dilemma</h2>
          <p className="text-lg leading-relaxed mb-4">
            In today's rapidly evolving technological landscape, businesses often face a critical choice: embrace the speed of AI-generated solutions or rely on the meticulous, often slower, path of purely hand-coded systems. While AI promises rapid development, it can sometimes lead to brittle, unmaintainable code. Conversely, traditional hand-coding ensures reliability and precision but can struggle to keep pace with market demands.
          </p>
          <p className="text-lg leading-relaxed">
            At Silicone Innovations, we believe this is a false choice. We've pioneered a third principle: **augmented expertise**.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold text-light-primary-text dark:text-dark-primary-text mb-6">Our Synthesis: Human Insight. AI Acceleration.</h2>
          <p className="text-lg leading-relaxed mb-4">
            Our approach seamlessly integrates the unparalleled speed of artificial intelligence with the irreplaceable judgment and creativity of human experts. AI acts as a powerful accelerator, handling boilerplate code, generating initial architectures, and automating rigorous testing at a scale impossible for humans alone. This strategic leverage of AI frees our seasoned engineers to focus on what they do best:
          </p>
          <ul className="list-disc list-inside text-lg leading-relaxed space-y-2 mb-6">
            <li>Architecting resilient, scalable systems.</li>
            <li>Solving complex logical challenges with innovative solutions.</li>
            <li>Ensuring ironclad security from conception to deployment.</li>
            <li>Refining every detail with critical human insight and quality assurance.</li>
          </ul>
          <p className="text-lg leading-relaxed">
            We don't just write code; we architect future-proof solutions. By combining machine intelligence with human oversight, we build faster, test smarter, and deliver software that is not only robust but also perfectly aligned with your strategic goals.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-semibold text-light-primary-text dark:text-dark-primary-text mb-6">Values That Drive Our Augmented Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-light-secondary-ui dark:bg-dark-secondary-ui p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-light-accent-blue dark:text-dark-accent-blue mb-3">Transparent by Design</h3>
              <p className="text-base leading-relaxed">
                We operate with complete transparency. Our proposals and documentation clearly delineate AI-accelerated components from hand-architected elements, ensuring you always understand our development process.
              </p>
            </div>
            <div className="bg-light-secondary-ui dark:bg-dark-secondary-ui p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-light-accent-blue dark:text-dark-accent-blue mb-3">Quality as a Mandate</h3>
              <p className="text-base leading-relaxed">
                Every line of code, whether AI-generated or human-written, undergoes rigorous code reviews, static analysis, and comprehensive testing protocols to guarantee the highest quality.
              </p>
            </div>
            <div className="bg-light-secondary-ui dark:bg-dark-secondary-ui p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-light-accent-blue dark:text-dark-accent-blue mb-3">Security First, Always</h3>
              <p className="text-base leading-relaxed">
                Our security-first approach is led by senior engineers who meticulously oversee architecture and vet all components for vulnerabilities, with AI assisting in testing, but human experts making the final call.
              </p>
            </div>
            <div className="bg-light-secondary-ui dark:bg-dark-secondary-ui p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-light-accent-blue dark:text-dark-accent-blue mb-3">Built for Tomorrow (Maintainability)</h3>
              <p className="text-base leading-relaxed">
                We deliver solutions, not technical debt. AI-assisted code is refactored, commented, and structured by our engineers to ensure it is clean, readable, and as maintainable as our hand-coded work.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AiVsHandCodedPage;
