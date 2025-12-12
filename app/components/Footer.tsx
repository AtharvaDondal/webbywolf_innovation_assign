export default function Footer() {
  const cols = [
    {
      title: 'Lorem Ipsum',
      items: ['Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum'],
    },
    {
      title: 'Lorem Ipsum',
      items: ['Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum'],
    },
    {
      title: 'Lorem Ipsum',
      items: ['Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum'],
    },
    {
      title: 'Lorem Ipsum',
      items: ['Lorem Ipsum', 'Lorem Ipsum'],
    },
  ];

  return (
    <footer className="w-full full-bleed bg-[#171e2b] text-white px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Logo / Brand column */}
          <div className="flex flex-col">
            <div className="inline-block bg-white/90 text-[#111827] font-bold px-4 py-2 rounded-sm">
              LOGO
            </div>
            
          </div>

          {/* Links columns */}
          {cols.map((c, i) => (
            <div key={i}>
              <h4 className="font-semibold text-sm text-white mb-4">{c.title}</h4>
              <ul className="space-y-3">
                {c.items.map((it, idx) => (
                  <li key={idx} className="text-sm text-white/70">
                    <a href="#" className="hover:text-white">{it}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* <div className="mt-12 border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-white/60">
          <span>© {new Date().getFullYear()} Company Name. All rights reserved.</span>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div> */}
      </div>
    </footer>
  );
}
