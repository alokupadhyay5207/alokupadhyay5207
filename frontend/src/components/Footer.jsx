export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t mt-10" id="contact">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-gray-600">
        <div className="flex flex-col gap-2">
          <div className="font-semibold">Shree Ramraj Memorial Public School</div>
          <div>Near Main Road, City, State, PIN 000000</div>
          <div>Contact: +91-98765-43210</div>
          <div>© {new Date().getFullYear()} SRMPS. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
