export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-purple-600 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center text-sm text-indigo-100">
          © {new Date().getFullYear()} ProductStore. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
