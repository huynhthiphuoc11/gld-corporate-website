import React from 'react';

interface NewsCardProps {
  title: string;
  date: string;
  thumbnail?: string;
}

export function NewsCard({ title, date, thumbnail }: NewsCardProps) {
  return (
    <div className="news-card">
      {thumbnail && <img src={thumbnail} alt={title} />}
      <h3>{title}</h3>
      <time>{date}</time>
    </div>
  );
}

