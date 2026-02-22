function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="border-t border-[var(--glass-border)] py-12 mt-20 bg-black">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-[var(--text-secondary)] text-xs">
                        Copyright © {year} Monoposto Hub. All rights reserved.
                    </div>
                    <div className="flex gap-6">
                        <a href="admin.html" className="text-[var(--text-secondary)] hover:text-white text-xs transition-colors">Admin Panel</a>
                        <a href="#" className="text-[var(--text-secondary)] hover:text-white text-xs transition-colors">Privacy Policy</a>
                        <a href="#" className="text-[var(--text-secondary)] hover:text-white text-xs transition-colors">Terms of Use</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}