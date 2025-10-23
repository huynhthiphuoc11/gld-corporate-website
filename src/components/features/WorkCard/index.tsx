import React from 'react';

interface WorkCardProps {
  title: string;
  description: string;
  thumbnail: string;
}

export function WorkCard({ title, description, thumbnail }: WorkCardProps) {
  return (
    <div className="work-card">
      <img src={thumbnail} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

