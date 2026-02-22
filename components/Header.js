function Header() {
  const currentPath = window.location.pathname;
  
  // Helper to determine active state
  const isActive = (path) => {
    if (path === 'index.html' && (currentPath === '/' || currentPath === '/index.html')) return true;
    return currentPath.includes(path);
  };

  const menuItems = [
    { label: 'Store', path: 'index.html' },
    { label: 'Customization', path: 'customization.html' },
    { label: 'Lap Presets', path: 'laps.html' },
    { label: 'Updates', path: 'updates.html' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-[var(--glass-border)] h-12">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <a href="index.html" className="text-white font-semibold tracking-tight flex items-center gap-2">
            <div className="icon-flag-triangle-right text-white"></div>
            <span>Monoposto</span>
        </a>
        
        <div className="flex items-center gap-8">
          {menuItems.map(item => (
            <a 
              key={item.path} 
              href={item.path} 
              className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}