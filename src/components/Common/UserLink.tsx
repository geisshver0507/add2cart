import React from 'react';
import { Link } from 'react-router-dom';

interface UserLinkProps {
  userId: string;
  name: string;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export default function UserLink({ userId, name, className = '', onClick }: UserLinkProps) {
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <Link
      to={`/user/${userId}`}
      className={`hover:text-blue-600 transition-colors ${className}`}
      onClick={handleClick}
    >
      {name}
    </Link>
  );
}
