import type { Category } from '../../types';

export function CategoryCard({ category }: { category: Category }) {
  return (
    <button className="group flex flex-col items-center gap-3 flex-shrink-0">
      <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${category.color} flex items-center justify-center text-3xl shadow-soft group-hover:shadow-lift group-hover:scale-110 transition-all duration-300`}>
        {category.icon}
      </div>
      <div className="text-center">
        <p className="font-semibold text-sm text-ink group-hover:text-primary transition-colors">{category.name}</p>
        <p className="text-xs text-ink-light">{category.count} places</p>
      </div>
    </button>
  );
}
