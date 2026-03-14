import React from 'react';

interface GenericPageProps {
  title: string;
}

export default function GenericPage({ title }: GenericPageProps) {
  return (
    <main className="flex-grow pt-[calc(var(--header-height)+3rem)] pb-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{title}</h1>
        <p className="text-xl text-slate-600">
          This is a placeholder page for {title}. Content will be added here soon.
        </p>
      </div>
    </main>
  );
}
