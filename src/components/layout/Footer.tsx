export default function Footer() {
  return (
    <footer className="bg-leaf-green-light border-t border-leaf-green mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-gray-700">
        <p className="text-sm">Leaf — вегетарианская доставка{new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}