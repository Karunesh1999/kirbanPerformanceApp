import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, ChevronRight, ExternalLink } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { TECHNICAL_RESOURCES } from '../../data/secondary';
import { EmptyState } from '../../components/common/StateViews';

export const ResourcesPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const types = [
    { id: 'all', label: 'All' },
    { id: 'catalog', label: 'Catalogs' },
    { id: 'parts_list', label: 'Parts Lists' },
    { id: 'tech_guide', label: 'Tech Guides' },
    { id: 'instructions', label: 'Instructions' },
  ];

  const list =
    filter === 'all'
      ? TECHNICAL_RESOURCES
      : TECHNICAL_RESOURCES.filter((r) => r.type === filter);

  return (
    <MainLayout title="Catalogs & Tech" showBack>
      <div className="space-y-4 px-3.5 pt-3">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {types.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                filter === t.id
                  ? 'border-[#C9232D] bg-[#C9232D] text-white'
                  : 'border-[#E7E7E7] bg-white text-[#202124]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {list.map((res) => (
            <Link
              key={res.id}
              to={`/resources/${res.id}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-4"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F8F8] text-[#C9232D]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#C9232D]">
                    {res.category}
                  </p>
                  <h2 className="mt-0.5 text-sm font-bold text-[#202124]">
                    {res.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs text-[#707070]">
                    {res.summary}
                  </p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#707070]" />
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export const ResourceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const resource = TECHNICAL_RESOURCES.find((r) => r.id === id);

  if (!resource) {
    return (
      <MainLayout title="Resource" showBack>
        <div className="p-4">
          <EmptyState
            title="Resource Not Found"
            description="Could not locate this technical resource."
          />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Technical Resource" showBack>
      <div className="px-3.5 pt-3">
        <article className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-3">
          <span className="inline-block rounded-md bg-[#F8F8F8] px-2 py-0.5 text-[10px] font-bold uppercase text-[#C9232D]">
            {resource.category}
          </span>
          <h1 className="text-lg font-extrabold text-[#202124]">
            {resource.title}
          </h1>
          <p className="text-xs font-medium text-[#707070]">
            Applicable Vehicles: {resource.applicableVehicles}
          </p>
          <div className="space-y-2.5 border-t border-[#E7E7E7] pt-3 text-sm leading-relaxed text-[#202124]">
            {resource.content.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {resource.sourceUrl && (
            <a
              href={resource.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 pt-2 text-xs font-bold text-[#C9232D] hover:underline"
            >
              View on kirbanperformance.com
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </article>
      </div>
    </MainLayout>
  );
};
