
export function Footer() {
  return (
    <footer className="bg-light-secondary-ui dark:bg-dark-secondary-ui text-light-primary-text dark:text-dark-primary-text mt-12">
      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Silicone Innovations. All rights reserved.</p>
          {/* Add social media links or other footer content here */}
        </div>
      </div>
    </footer>
  );
}
