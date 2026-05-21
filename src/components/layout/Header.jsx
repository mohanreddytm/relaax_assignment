import { Search, Gem, Plus, User, Menu } from 'lucide-react';
import Button from '../common/Button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-navbar">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 sm:gap-4">
          <div className="flex-1 min-w-0 max-w-2xl hidden sm:block">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                strokeWidth={2}
              />
              <input
                type="search"
                placeholder="Find influencers to collaborate with"
                className="w-full h-10 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 border border-blue-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <button
            type="button"
            className="sm:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-300 text-gray-500"
            aria-label="Search"
          >
            <Search className="h-4 w-4" strokeWidth={2} />
          </button>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Button
              variant="upgrade"
              size="md"
              icon={Gem}
              className="whitespace-nowrap"
            >
              <span className="hidden sm:inline">Upgrade</span>
            </Button>

            <Button
              variant="primary"
              size="md"
              className="whitespace-nowrap"
            >
              <Plus className="h-4 w-4 shrink-0" strokeWidth={2.5} />
              <span className="hidden sm:inline">Create Campaign</span>
            </Button>

            <div className="flex items-center gap-1 pl-1 pr-2 py-1 border border-gray-200 rounded-full bg-white">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <User className="h-4 w-4" strokeWidth={2} />
              </div>
              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
                aria-label="Menu"
              >
                <Menu className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        <div className="pb-3 sm:hidden">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
              strokeWidth={2}
            />
            <input
              type="search"
              placeholder="Find influencers to collaborate with"
              className="w-full h-10 pl-10 pr-4 text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
