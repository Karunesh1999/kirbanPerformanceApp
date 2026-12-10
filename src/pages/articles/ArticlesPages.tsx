import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Download } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { MainLayout } from '../../components/layout/MainLayout';
import { ARTICLES } from '../../data/articles';
import { SearchBar } from '../../components/common/SearchBar';
import { EmptyState } from '../../components/common/StateViews';

export const ArticlesPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Buyer Guide', 'Restoration', 'Tech & Performance', 'History'];

  const filtered = ARTICLES.filter((a) => {
    const matchesCat = category === 'All' || a.category === category;
    const matchesQ =
      !query.trim() ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQ;
  });

  return (
    <MainLayout title="Kirban Inner Circle" showBack>
      <div className="space-y-4 px-3.5 pt-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search Inner Circle articles..."
        />

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                category === cat
                  ? 'border-[#C9232D] bg-[#C9232D] text-white'
                  : 'border-[#E7E7E7] bg-white text-[#202124]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((article) => (
            <Link
              key={article.id}
              to={`/articles/${article.slug}`}
              className="block overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white"
            >
              {article.image && (
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
              )}
              <div className="p-4">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold uppercase tracking-wider text-[#C9232D]">
                    {article.category}
                  </span>
                  <span className="text-[#707070]">{article.date}</span>
                </div>
                <h2 className="mt-1.5 text-base font-bold leading-snug text-[#202124]">
                  {article.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#707070]">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <MainLayout title="Article" showBack>
        <div className="p-4">
          <EmptyState
            title="Article Not Found"
            description="Could not locate this Kirban Inner Circle article."
          />
        </div>
      </MainLayout>
    );
  }

  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const maxWidth = pageWidth - 28;
    let y = 20;

    doc.setFontSize(10);
    doc.setTextColor(201, 35, 45);
    doc.text(`KIRBAN INNER CIRCLE • ${article.category.toUpperCase()}`, 14, y);
    y += 8;

    doc.setFontSize(16);
    doc.setTextColor(32, 33, 36);
    const titleLines = doc.splitTextToSize(article.title, maxWidth);
    doc.text(titleLines, 14, y);
    y += titleLines.length * 7 + 3;

    doc.setFontSize(10);
    doc.setTextColor(112, 112, 112);
    doc.text(`By ${article.author} • ${article.date}`, 14, y);
    y += 10;

    doc.setFontSize(11);
    doc.setTextColor(32, 33, 36);
    article.content.forEach((paragraph) => {
      const lines = doc.splitTextToSize(paragraph, maxWidth);
      if (y + lines.length * 6 > 280) {
        doc.addPage();
        y = 20;
      }
      doc.text(lines, 14, y);
      y += lines.length * 6 + 4;
    });

    doc.save(`${article.slug}.pdf`);
  };

  return (
    <MainLayout title="Inner Circle" showBack>
      <article className="space-y-4 px-3.5 pt-3 pb-6">
        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            className="aspect-[16/9] w-full rounded-2xl border border-[#E7E7E7] object-cover"
          />
        )}
        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-[#C9232D]">
              {article.category}
            </span>
            <span className="text-[#707070]">{article.date}</span>
          </div>
          <h1 className="text-xl font-extrabold leading-snug text-[#202124]">
            {article.title}
          </h1>
          <p className="text-xs text-[#707070]">By {article.author}</p>
          <div className="space-y-3 border-t border-[#E7E7E7] pt-3 text-sm leading-relaxed text-[#202124]">
            {article.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#C9232D] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#a81c24]"
            >
              <Download className="h-4 w-4" />
              Download as PDF
            </button>
          </div>
        </div>
      </article>
    </MainLayout>
  );
};
